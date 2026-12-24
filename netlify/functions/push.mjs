/**
 * App push notifications.
 *   POST /api/push/register  {token}              the app saves this phone's Expo push token (public)
 *   POST /api/push/send      {title, body}        admin only: notifies every saved phone
 * Tokens live in Netlify Blobs (one per key, nothing public), so none of this reads Firestore.
 * Optional: EXPO_ACCESS_TOKEN in Netlify, if "enhanced push security" is turned on at expo.dev.
 */
import { getStore } from '@netlify/blobs';

const FIREBASE_KEY = 'AIzaSyAGs_fbwAPvlvTstHiFsZVffkA1SNcJpCI'; // public web key, same as the site
const ADMIN_UID = 'mGdEmWKJEoWPy3I29OFswZsoGsl1'; // ouallinone@gmail.com, same as firestore.rules
const EXPO_SEND = 'https://exp.host/--/api/v2/push/send';
const TOKEN = /^Expo(nent)?PushToken\[[\w-]{10,200}\]$/;

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** The request must carry the admin's Firebase ID token; Google checks it, we check whose it is. */
async function isAdmin(req) {
  const idToken = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!idToken) return false;
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_KEY}`, {
    method: 'POST',
    // The web key only accepts requests from the site.
    headers: { 'Content-Type': 'application/json', Referer: 'https://www.ouallinone.com/' },
    body: JSON.stringify({ idToken }),
  });
  return res.ok && (await res.json()).users?.[0]?.localId === ADMIN_UID;
}

async function send(store, title, body) {
  const tokens = (await store.list()).blobs.map((b) => b.key);
  const access = (globalThis.Netlify?.env.get('EXPO_ACCESS_TOKEN') ?? process.env.EXPO_ACCESS_TOKEN ?? '').trim();
  let sent = 0;
  let failed = 0;
  let why = '';
  // Expo takes at most 100 per request, and 600 a second.
  for (let i = 0; i < tokens.length; i += 100) {
    const batch = tokens.slice(i, i + 100);
    const res = await fetch(EXPO_SEND, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...(access ? { Authorization: `Bearer ${access}` } : {}) },
      body: JSON.stringify(batch.map((to) => ({ to, title, body: body || undefined, sound: 'default', channelId: 'default' }))),
    }).catch(() => null);
    const tickets = res?.ok ? (await res.json()).data ?? [] : [];
    if (!tickets.length) {
      failed += batch.length;
      why = `Expo did not accept the request (${res?.status ?? 'no answer'})`;
      continue;
    }
    await Promise.all(
      tickets.map(async (t, n) => {
        if (t.status === 'ok') return void (sent += 1);
        failed += 1;
        why = t.message ?? why;
        // The app was removed or notifications were switched off: forget that phone.
        if (t.details?.error === 'DeviceNotRegistered') await store.delete(batch[n]);
      }),
    );
  }
  return { total: tokens.length, sent, failed, why };
}

export default async (req) => {
  if (req.method !== 'POST') return reply(405, { error: 'POST only' });
  const action = new URL(req.url).pathname.split('/').pop();
  const data = await req.json().catch(() => ({}));
  const store = getStore('push-tokens');

  if (action === 'register') {
    if (typeof data.token !== 'string' || !TOKEN.test(data.token)) return reply(400, { error: 'Not a push token.' });
    await store.set(data.token, String(Date.now()));
    return reply(200, { ok: true });
  }

  if (!(await isAdmin(req).catch(() => false))) return reply(401, { error: 'Sign in again as the admin.' });
  const title = typeof data.title === 'string' ? data.title.trim().slice(0, 120) : '';
  const body = typeof data.body === 'string' ? data.body.trim().slice(0, 180) : '';
  if (!title) return reply(400, { error: 'A title is needed.' });
  return reply(200, await send(store, title, body));
};

export const config = { path: ['/api/push/register', '/api/push/send'] };
