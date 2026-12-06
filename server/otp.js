// One-time codes for email verification.
// Only a keyed hash of the code is stored. A code lasts 10 minutes and allows 5 tries;
// a new one can be sent once a minute, at most 5 per hour.
import crypto from 'node:crypto'
import { config } from './config.js'
import { sendCode } from './mail.js'
import { HttpError } from './http.js'

const TTL = 10 * 60 * 1000
const MAX_TRIES = 5
const COOLDOWN = 60 * 1000
const HOURLY = 5
const HOUR = 60 * 60 * 1000

const hash = (userId, code) => crypto.createHmac('sha256', config().jwtSecret).update(`${userId}:${code}`).digest('hex')

// Creates a code, saves its hash on the user and emails it.
export async function issueCode(store, user, now = Date.now()) {
  const prev = user.otp || {}
  if (prev.sentAt && now - prev.sentAt < COOLDOWN) {
    const wait = Math.ceil((COOLDOWN - (now - prev.sentAt)) / 1000)
    throw new HttpError(429, `Please wait ${wait}s before asking for another code.`, { retryAfter: wait })
  }
  const recent = (prev.sends || []).filter((t) => now - t < HOUR)
  if (recent.length >= HOURLY) throw new HttpError(429, 'Too many codes requested. Try again in an hour.')

  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0')
  await store.users.update(user.id, {
    otp: { hash: hash(user.id, code), expires: now + TTL, tries: 0, sentAt: now, sends: [...recent, now] },
  })
  try {
    return await sendCode({ to: user.email, name: user.name, code })
  } catch (e) {
    // don't make them wait out the cooldown for an email that never left
    await store.users.update(user.id, { otp: { ...prev, sends: recent } })
    if (e.status) throw new HttpError(e.status, e.message)
    console.error('[reviso mail]', e)
    throw new HttpError(502, "Couldn't send the email. Check the address and try again in a minute.")
  }
}

// Throws if the code is wrong or expired; clears it once it's used.
export async function checkCode(store, user, code, now = Date.now()) {
  const otp = user.otp
  if (!otp?.hash || now > otp.expires) throw new HttpError(400, 'That code has expired. Send a new one.')
  if (otp.tries >= MAX_TRIES) throw new HttpError(429, 'Too many wrong tries. Send a new code.')
  const a = Buffer.from(hash(user.id, code))
  const b = Buffer.from(otp.hash)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    const tries = otp.tries + 1
    await store.users.update(user.id, { otp: { ...otp, tries } })
    const left = MAX_TRIES - tries
    throw new HttpError(400, left > 0 ? `Wrong code. ${left} ${left === 1 ? 'try' : 'tries'} left.` : 'Too many wrong tries. Send a new code.')
  }
  // keep the send history (for the hourly limit), drop the code
  await store.users.update(user.id, { otp: { sends: otp.sends || [], sentAt: otp.sentAt } })
}
