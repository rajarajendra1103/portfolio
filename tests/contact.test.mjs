import test from 'node:test'
import assert from 'node:assert/strict'
import { env } from 'node:process'
import nodemailer from 'nodemailer'
import contact from '../netlify/functions/contact.mjs'

const visitor = { name: 'Test', email: 'visitor@example.org', message: 'Hello' }
function submit(fields) {
  return contact(new Request('https://example.org/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...visitor, ...fields }),
  }))
}

test('rejects invalid submissions before SMTP', async () => {
  for (const fields of [{ website: 'bot' }, { email: 'a@b.co,other@example.org' },
    { message: '  ' }, { message: 'x'.repeat(5001) }, { name: null }]) {
    assert.equal((await submit(fields)).status, 400)
  }
})

test('sends only to the portfolio owner and handles unavailable SMTP', async t => {
  const previous = env.GMAIL_APP_PASSWORD
  t.after(() => {
    if (previous === undefined) delete env.GMAIL_APP_PASSWORD
    else env.GMAIL_APP_PASSWORD = previous
  })
  const send = t.mock.fn(async () => ({}))
  const transport = t.mock.method(nodemailer, 'createTransport', () => ({ sendMail: send }))
  delete env.GMAIL_APP_PASSWORD
  assert.equal((await submit()).status, 503)
  env.GMAIL_APP_PASSWORD = 'test-only'
  const result = await submit({ to: 'another@example.org' })
  assert.deepEqual(await result.json(), { sent: true })
  const options = transport.mock.calls[0].arguments[0]
  assert.equal(options.secure, true)
  assert.equal(options.host, 'smtp.gmail.com')
  const mail = send.mock.calls[0].arguments[0]
  assert.equal(mail.to, 'rajarajendraprasad123@gmail.com')
  assert.equal(mail.replyTo, visitor.email)
  assert.ok(mail.text.includes(visitor.message))
  send.mock.mockImplementation(() => { throw new Error('private details') })
  const error = await submit()
  assert.equal(error.status, 502)
  assert.equal(await error.text(), '')
})
