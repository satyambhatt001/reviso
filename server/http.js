// Small helpers shared by the routes.
export class HttpError extends Error {
  constructor(status, message, extra) {
    super(message)
    this.status = status
    this.extra = extra // extra fields for the JSON error body
  }
}

// Wraps async route handlers so a thrown error reaches the error middleware.
export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

// Day offset sent by the browser (minutes, as from Date#getTimezoneOffset), clamped to real values.
export const tzOffset = (req) => {
  const n = Number(req.get('x-tz-offset'))
  return Number.isFinite(n) && Math.abs(n) <= 840 ? n : 0
}
