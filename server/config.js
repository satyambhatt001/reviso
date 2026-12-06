// Settings for the accounts backend, read from environment variables.
//   MONGODB_URI  MongoDB connection string (Atlas). Without it, development uses a local JSON file.
//   JWT_SECRET   Secret for signing login tokens. Required in production.
import crypto from 'node:crypto'

const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)

let devSecret
export function config() {
  const mongoUri = process.env.MONGODB_URI || ''
  let jwtSecret = process.env.JWT_SECRET || ''
  if (!jwtSecret && !isProd) {
    // Fine for local development: tokens just stop working when the server restarts.
    devSecret ||= crypto.randomBytes(32).toString('hex')
    jwtSecret = devSecret
  }
  return {
    isProd,
    mongoUri,
    jwtSecret,
    // On Vercel the file system is read-only and short-lived, so accounts need MongoDB there.
    storeKind: mongoUri ? 'mongo' : isProd ? 'none' : 'file',
    devDbPath: process.env.REVISO_DEV_DB || '.reviso-dev-db.json',
    // The one account that sees the private sections (server/private/*.md).
    ownerEmail: (process.env.OWNER_EMAIL || 'satyamk071@gmail.com').trim().toLowerCase(),
  }
}
