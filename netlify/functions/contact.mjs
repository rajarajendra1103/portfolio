import { env } from 'node:process'
import nodemailer from 'nodemailer'

export const config = {
  path: '/api/contact',
  rateLimit: { windowSize: 60, windowLimit: 5, aggregateBy: ['ip'] },
}

const inbox = 'rajarajendraprasad123@gmail.com'

export default async function contact(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return new Response(null, { status: 415 })
  }
  const raw = await request.text()
  if (raw.length > 32000) return new Response(null, { status: 413 })

  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return new Response(null, { status: 400 })
  }

  if (data?.website || !['name', 'email', 'message'].every(key => typeof data?.[key] === 'string')) {
    return new Response(null, { status: 400 })
  }
  const name = data.name.trim()
  const email = data.email.trim()
  const message = data.message.trim()
  if (!name || name.length > 100 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(email) ||
      !message || message.length > 5000) {
    return new Response(null, { status: 400 })
  }

  const user = env.BREVO_SMTP_USER?.trim()
  const pass = env.BREVO_SMTP_KEY?.trim()
  const sender = env.BREVO_SENDER_EMAIL?.trim()
  if (!user || !pass || !sender) return new Response(null, { status: 503 })

  try {
    const mailer = nodemailer.createTransport({
      host: 'smtp-relay.brevo.com', port: 587, secure: false, requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
    })
    await mailer.sendMail({
      from: sender, to: inbox, replyTo: email,
      subject: 'New portfolio contact',
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    return Response.json({ sent: true })
  } catch {
    return new Response(null, { status: 502 })
  }
}
