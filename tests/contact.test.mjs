import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../app/api/contact/route.js';

const allowedSite = 'https://serphawk.in';
const fixture = { name: 'Demo Visitor', email: 'visitor@example.test', topic: 'CRM subscription', message: 'Please send me a CRM quote.', token: 'fixture-verification-token' };
const settings = { CONTACT_TURNSTILE_SECRET_KEY: 'fixture', RESEND_API_KEY: 'fixture', CONTACT_FROM_EMAIL: 'website@forms.example.test' };

function request(body = fixture, origin = allowedSite) {
  return new Request(`${allowedSite}/api/contact`, {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
}

let saved;
beforeEach(() => {
  saved = Object.fromEntries(Object.keys(settings).map(key => [key, process.env[key]]));
  Object.assign(process.env, settings);
});
afterEach(() => {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('delivers a verified enquiry to the business inbox', async ({mock}) => {
  const transport = mock.method(globalThis, 'fetch', async (url, init) => {
    if (url.includes('siteverify')) return Response.json({ success: true, hostname: 'serphawk.in', action: 'contact' });
    assert.equal(url, 'https://api.resend.com/emails');
    const message = JSON.parse(init.body);
    assert.deepEqual(message.to, ['contact@serphawk.in']);
    assert.equal(message.reply_to, fixture.email);
    assert.match(message.text, /Please send me a CRM quote/);
    return Response.json({ id: 'fixture' });
  });
  const response = await POST(request());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(transport.mock.callCount(), 2);
});

test('rejects cross-origin, incomplete, and automated requests before delivery', async ({mock}) => {
  const transport = mock.method(globalThis, 'fetch', () => assert.fail('Unexpected provider call'));
  assert.equal((await POST(request(fixture, 'https://other.example'))).status, 403);
  assert.equal((await POST(request({ ...fixture, email: '' }))).status, 400);
  assert.equal((await POST(request({ ...fixture, website: 'sample' }))).status, 400);
  assert.equal(transport.mock.callCount(), 0);
});

test('rejects verification from another host and reports provider failures', async ({mock}) => {
  let hostname = 'other.example';
  const transport = mock.method(globalThis, 'fetch', async url => url.includes('siteverify')
    ? Response.json({ success: true, hostname, action: 'contact' })
    : new Response(null, { status: 429 }));
  assert.equal((await POST(request())).status, 400);
  assert.equal(transport.mock.callCount(), 1);
  hostname = 'serphawk.in';
  assert.equal((await POST(request())).status, 502);
});
