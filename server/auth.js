// Passwords are hashed with bcrypt; sessions are a signed JWT in an httpOnly cookie,
// so page scripts can never read the token.
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from './config.js'

export const COOKIE = 'reviso_token'
const MAX_AGE_DAYS = 30

export const hashPassword = (pw) => bcrypt.hash(pw, 10)
export const checkPassword = (pw, hash) => bcrypt.compare(pw, hash)

export function setSession(res, userId) {
  const { jwtSecret, isProd } = config()
  const token = jwt.sign({ sub: String(userId) }, jwtSecret, { expiresIn: `${MAX_AGE_DAYS}d` })
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: MAX_AGE_DAYS * 24 * 60 * 60 * 1000,
    path: '/',
  })
}

export function clearSession(res) {
  res.clearCookie(COOKIE, { path: '/' })
}

export function readUserId(req) {
  const token = req.cookies?.[COOKIE]
  if (!token) return null
  try {
    return jwt.verify(token, config().jwtSecret).sub
  } catch {
    return null
  }
}

// The owner must have confirmed the address with a code, so nobody else can claim it by signing up with it.
export const isOwner = (u) => Boolean(u && u.verified === true && u.email === config().ownerEmail)

// What the browser is allowed to see about a user.
export const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name || '', owner: isOwner(u) })

// Slows down password guessing: 10 failed logins per email+IP per 15 minutes.
// Kept in memory, so it's per server instance; good enough for a personal app.
const failures = new Map()
const WINDOW = 15 * 60 * 1000
export function tooManyFailures(key) {
  const f = failures.get(key)
  if (!f || Date.now() - f.first > WINDOW) return false
  return f.count >= 10
}
export function noteFailure(key) {
  const f = failures.get(key)
  if (!f || Date.now() - f.first > WINDOW) failures.set(key, { first: Date.now(), count: 1 })
  else f.count++
}
export const clearFailures = (key) => failures.delete(key)
