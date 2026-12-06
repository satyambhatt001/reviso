import { Router } from 'express'
import { z } from 'zod'
import { wrap, HttpError } from '../http.js'
import {
  hashPassword, checkPassword, setSession, clearSession, publicUser,
  tooManyFailures, noteFailure, clearFailures,
} from '../auth.js'
import { issueCode, checkCode } from '../otp.js'

const r = Router()

const email = z.string().trim().toLowerCase().email('enter a valid email').max(200)
const registerBody = z.object({
  name: z.string().trim().max(80).optional().default(''),
  email,
  password: z.string().min(8, 'use at least 8 characters').max(200),
})
const loginBody = z.object({ email, password: z.string().min(1).max(200) })
const verifyBody = z.object({ email, code: z.string().trim().regex(/^\d{6}$/, 'enter the 6-digit code') })
const resendBody = z.object({ email })

// Only a confirmed email counts. Accounts made before verification existed get asked for a code at their next sign-in.
const isVerified = (u) => u.verified === true

// Tells the browser to show the code screen. devCode only appears in local development without email set up.
const needsCode = (res, status, email, sent) =>
  res.status(status).json({ needsVerification: true, email, ...(sent?.devCode ? { devCode: sent.devCode } : {}) })

// Sign-up creates an unverified account and emails a code. No session until the code is entered.
r.post('/register', wrap(async (req, res) => {
  const { name, email, password } = registerBody.parse(req.body)
  const passwordHash = await hashPassword(password)
  let user = await req.store.users.findByEmail(email)
  if (user && isVerified(user)) throw new HttpError(409, 'An account with this email already exists. Sign in instead.')
  if (user) {
    // nobody proved they own this address yet, so whoever signs up now can claim it
    user = await req.store.users.update(user.id, { name, passwordHash })
  } else {
    try {
      user = await req.store.users.create({ email, name, passwordHash, verified: false })
    } catch (e) {
      if (e?.code === 11000) throw new HttpError(409, 'An account with this email already exists. Sign in instead.')
      throw e
    }
  }
  const sent = await issueCode(req.store, user)
  needsCode(res, 202, email, sent)
}))

r.post('/verify', wrap(async (req, res) => {
  const { email, code } = verifyBody.parse(req.body)
  const user = await req.store.users.findByEmail(email)
  if (!user) throw new HttpError(400, 'That code has expired. Send a new one.')
  if (isVerified(user)) throw new HttpError(400, 'This email is already verified. Sign in instead.')
  await checkCode(req.store, user, code)
  const done = await req.store.users.update(user.id, { verified: true })
  setSession(res, done.id)
  res.json({ user: publicUser(done) })
}))

r.post('/resend', wrap(async (req, res) => {
  const { email } = resendBody.parse(req.body)
  const user = await req.store.users.findByEmail(email)
  // same answer whether or not the account exists, so this can't be used to probe emails
  if (!user || isVerified(user)) return res.json({ ok: true })
  const sent = await issueCode(req.store, user)
  res.json({ ok: true, ...(sent.devCode ? { devCode: sent.devCode } : {}) })
}))

r.post('/login', wrap(async (req, res) => {
  const { email, password } = loginBody.parse(req.body)
  const key = `${req.ip}|${email}`
  if (tooManyFailures(key)) throw new HttpError(429, 'Too many wrong passwords. Try again in 15 minutes.')
  const user = await req.store.users.findByEmail(email)
  // same message either way, so the form doesn't reveal which emails have accounts
  if (!user || !(await checkPassword(password, user.passwordHash))) {
    noteFailure(key)
    throw new HttpError(401, 'Wrong email or password.')
  }
  clearFailures(key)
  if (!isVerified(user)) {
    // right password but never confirmed: send a fresh code (unless one went out in the last minute)
    let sent = null
    try {
      sent = await issueCode(req.store, user)
    } catch (e) {
      if (e.status !== 429) throw e
    }
    return needsCode(res, 403, email, sent)
  }
  setSession(res, user.id)
  res.json({ user: publicUser(user) })
}))

r.post('/logout', (req, res) => {
  clearSession(res)
  res.json({ ok: true })
})

r.get('/me', wrap(async (req, res) => {
  const user = req.userId ? await req.store.users.findById(req.userId) : null
  if (!user && req.userId) clearSession(res) // token for a deleted account
  res.json({ user: user ? publicUser(user) : null })
}))

export default r
