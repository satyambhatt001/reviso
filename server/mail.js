// Sends the verification email with Nodemailer.
//   SMTP_USER / SMTP_PASS   e.g. a Gmail address and a Gmail "app password"
//   SMTP_HOST / SMTP_PORT   optional, default smtp.gmail.com:465
//   MAIL_FROM               optional, default "Reviso <SMTP_USER>"
// Without SMTP in development, the code is printed in the terminal instead.
import nodemailer from 'nodemailer'
import { config } from './config.js'

let transport
let transportKey

export const mailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS)

function getTransport() {
  const key = [process.env.SMTP_HOST, process.env.SMTP_PORT, process.env.SMTP_USER].join('|')
  if (!transport || key !== transportKey) {
    const port = Number(process.env.SMTP_PORT || 465)
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
    transportKey = key
  }
  return transport
}

const html = (name, code) => `
<div style="font-family:Georgia,serif;max-width:460px;margin:auto;padding:24px;color:#1d1c1a">
  <h2 style="margin:0 0 12px">reviso<span style="color:#c89400">.</span></h2>
  <p>Hi${name ? ' ' + escapeHtml(name) : ''},</p>
  <p>Your verification code is:</p>
  <p style="font:700 32px/1 'Courier New',monospace;letter-spacing:8px;margin:18px 0">${code}</p>
  <p style="color:#7a776f;font-size:14px">It expires in 10 minutes. If you didn't try to sign up for Reviso, ignore this email.</p>
</div>`

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

// Returns { delivered: true } or, in development without SMTP, { devCode } so you can still test.
export async function sendCode({ to, name, code }) {
  if (!mailConfigured()) {
    if (config().isProd) {
      const e = new Error('Email is not set up on this server. Add SMTP_USER and SMTP_PASS.')
      e.status = 503
      throw e
    }
    console.log(`\n[reviso] verification code for ${to}: ${code}  (no SMTP set up, so it wasn't emailed)\n`)
    return { devCode: code }
  }
  await getTransport().sendMail({
    from: process.env.MAIL_FROM || `Reviso <${process.env.SMTP_USER}>`,
    to,
    subject: `${code} is your Reviso code`,
    text: `Your Reviso verification code is ${code}. It expires in 10 minutes. If you didn't try to sign up, ignore this email.`,
    html: html(name, code),
  })
  return { delivered: true }
}
