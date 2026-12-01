/**
 * /api/judge: runs code for the coding practice pages on our Judge0 server.
 *
 *   GET  /api/judge                 → { ready }  (is a judge server configured?)
 *   POST /api/judge {language, source, stdins[]} → { tokens }  (one submission per input)
 *   GET  /api/judge?tokens=a,b,c    → { results: [{ status, stdout, stderr, compile, time, memory }] }
 *
 * The judge server's address and password stay secret in Netlify's environment variables
 * (JUDGE_URL, e.g. https://judge.ouallinone.com, and JUDGE_TOKEN, Judge0's AUTHN token). Only
 * the five site languages are accepted, and code, inputs and the number of runs are capped, so
 * the server can't be used for anything else. The judge server also limits requests per address.
 */
// Judge0 language ids. Judge0 versions differ, so on first use we ask the server which languages it has
// and pick the newest of each (newer GCC, JDK, Python and Node); these defaults are the oldest set.
const LANGS = { c: 50, cpp: 54, java: 62, python: 71, javascript: 63 };
const WANT = { c: /^C \(GCC/, cpp: /^C\+\+ \(GCC/, java: /^Java \(/, python: /^Python \(3/, javascript: /^JavaScript \(Node/ };
let resolved = null;
const ver = (name) => (name.match(/(\d+(?:\.\d+)*)\)?$/)?.[1] ?? '0').split('.').map(Number);
const newer = (a, b) => { for (let i = 0; i < 4; i++) { if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0); } return false; };
async function languages() {
  if (resolved) return resolved;
  const res = await judge('/languages').catch(() => null);
  const list = res?.ok ? await res.json().catch(() => []) : [];
  const out = { ...LANGS };
  for (const [key, re] of Object.entries(WANT)) {
    let best = null;
    for (const l of list) if (re.test(l.name) && (!best || newer(ver(l.name), ver(best.name)))) best = l;
    if (best) out[key] = best.id;
  }
  if (list.length) resolved = out;
  return out;
}
const MAX_SOURCE = 64 * 1024, MAX_INPUT = 256 * 1024, MAX_TESTS = 12;
// Generous for practice; Java needs more memory to start the JVM.
const LIMITS = { cpu_time_limit: 3, wall_time_limit: 6, memory_limit: 256000 };

const env = (k) => (globalThis.Netlify?.env.get(k) ?? process.env[k] ?? '').trim();
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const b64 = (s) => Buffer.from(s ?? '', 'utf8').toString('base64');
const unb64 = (s) => (s ? Buffer.from(s, 'base64').toString('utf8') : '');

async function judge(path, init = {}, clientIp = '') {
  const base = env('JUDGE_URL').replace(/\/+$/, '');
  // X-Client-IP lets the judge server's proxy limit runs per student (see JUDGE-SETUP.md).
  const headers = { 'Content-Type': 'application/json', ...(env('JUDGE_TOKEN') ? { 'X-Auth-Token': env('JUDGE_TOKEN') } : {}), ...(clientIp ? { 'X-Client-IP': clientIp } : {}) };
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    return await fetch(`${base}${path}`, { ...init, headers, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

export default async (req) => {
  const url = new URL(req.url);
  if (!env('JUDGE_URL')) return reply(req.method === 'GET' && !url.searchParams.get('tokens') ? 200 : 503, { ready: false, error: 'The judge server is not set up yet.' });

  if (req.method === 'GET') {
    const tokens = (url.searchParams.get('tokens') ?? '').split(',').filter((t) => /^[0-9a-f-]{36}$/i.test(t)).slice(0, MAX_TESTS);
    if (!tokens.length) return reply(200, { ready: true });
    const res = await judge(`/submissions/batch?base64_encoded=true&fields=token,stdout,stderr,compile_output,message,status,time,memory&tokens=${tokens.join(',')}`).catch(() => null);
    if (!res?.ok) return reply(502, { error: 'The judge server did not answer. Try again in a moment.' });
    const data = await res.json();
    return reply(200, {
      results: (data.submissions ?? []).map((s) => ({
        status: s?.status?.description ?? 'Unknown', statusId: s?.status?.id ?? 0,
        stdout: unb64(s?.stdout), stderr: unb64(s?.stderr), compile: unb64(s?.compile_output) || unb64(s?.message),
        time: s?.time ? Number(s.time) : null, memory: s?.memory ?? null,
      })),
    });
  }

  if (req.method !== 'POST') return reply(405, { error: 'GET or POST only' });
  const body = await req.json().catch(() => null);
  const langId = (await languages())[body?.language];
  const stdins = Array.isArray(body?.stdins) ? body.stdins : [];
  if (!langId) return reply(400, { error: 'Unknown language.' });
  if (typeof body.source !== 'string' || !body.source.trim()) return reply(400, { error: 'Write some code first.' });
  if (body.source.length > MAX_SOURCE) return reply(413, { error: 'The code is too long (64 KB at most).' });
  if (!stdins.length || stdins.length > MAX_TESTS || stdins.some((s) => typeof s !== 'string' || s.length > MAX_INPUT)) return reply(400, { error: 'Bad test inputs.' });

  const res = await judge('/submissions/batch?base64_encoded=true', {
    method: 'POST',
    body: JSON.stringify({ submissions: stdins.map((stdin) => ({ language_id: langId, source_code: b64(body.source), stdin: b64(stdin), ...LIMITS })) }),
  }, req.headers.get('x-nf-client-connection-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '').catch(() => null);
  if (!res) return reply(502, { error: 'The judge server did not answer. Try again in a moment.' });
  if (res.status === 429) return reply(429, { error: 'Too many runs in a short time. Wait a minute and try again.' });
  if (!res.ok) return reply(502, { error: `The judge server refused the code (${res.status}).` });
  const tokens = (await res.json()).map((s) => s.token).filter(Boolean);
  return reply(200, { tokens });
};

export const config = { path: '/api/judge' };
