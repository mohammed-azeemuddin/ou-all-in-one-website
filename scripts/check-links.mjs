/**
 * Checks that every file the site links to still opens: each papers / notes / lab manual doc in
 * Firestore (Drive files, Drive folders, college websites) and every PDF inside a notes folder
 * (dist/data/folders.json, from the last build). A link that is gone or private counts as a "false
 * claim of downloadable content" for AdSense, so fix or remove what this lists.
 *
 *   node scripts/check-links.mjs          (uses the Firestore cache from the last build: 0 reads)
 *
 * Writes DEAD-LINKS.md (for people) and .cache/dead-links.json, and prints a summary.
 * Drive answers 200 for a public file, 404 for a deleted one, and redirects a private one to sign-in.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { collectionDocs, decodeDoc } from './lib/firestore.mjs';

const COURSES = ['engineering', 'pharmacy', 'bba', 'law', 'other'];
const COLLECTIONS = [...COURSES.flatMap((c) => [`${c}_qp`, `${c}_notes`]), 'lab_manuals'];
const FILE = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/;
const FOLDER = /drive\.google\.com\/drive\/(?:mobile\/)?(?:u\/\d+\/)?folders\/([\w-]{10,})/;
const UA = 'Mozilla/5.0 (compatible; link-check)';

const targets = [];
for (const col of COLLECTIONS) {
  for (const d of (await collectionDocs(col)).map(decodeDoc)) {
    const url = String(d.url ?? '').trim();
    if (!/^https?:\/\//.test(url)) continue;
    const file = url.match(FILE)?.[1];
    const folder = url.match(FOLDER)?.[1];
    const check = file ? `https://drive.google.com/file/d/${file}/view` : folder ? `https://drive.google.com/embeddedfolderview?id=${folder}` : url;
    targets.push({ col, id: d.id, name: d.name ?? '', url, check, kind: file ? 'drive file' : folder ? 'drive folder' : 'website' });
  }
}
let folders = {};
if (existsSync('dist/data/folders.json')) folders = JSON.parse(readFileSync('dist/data/folders.json', 'utf8')).folders ?? {};
const folderOwner = new Map(targets.filter((t) => t.kind === 'drive folder').map((t) => [t.url.match(FOLDER)[1], t]));
for (const [fid, entries] of Object.entries(folders)) {
  const owner = folderOwner.get(fid);
  for (const e of entries ?? []) {
    if (e.kind !== 'pdf') continue;
    targets.push({ col: owner?.col ?? '(folder)', id: owner?.id ?? fid, name: `${owner?.name ?? fid} › ${e.name}`, url: `https://drive.google.com/file/d/${e.id}/view`, check: `https://drive.google.com/file/d/${e.id}/view`, kind: 'pdf in folder' });
  }
}

async function status(url) {
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
      res.body?.cancel();
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 3000 * (i + 1)));
        continue;
      }
      const loc = res.headers.get('location') ?? '';
      if (res.status >= 300 && res.status < 400) {
        if (/accounts\.google\.com|ServiceLogin/.test(loc)) return 'private';
        if (/google\.com\/sorry/.test(loc)) return 'rate limited'; // Google's "unusual traffic" page: stop, don't push on
        if (!url.includes('drive.google.com')) return status(new URL(loc, url).href); // college sites move pages around
        return `redirect ${res.status}`;
      }
      return res.status === 200 ? 'ok' : res.status === 404 ? 'missing' : `HTTP ${res.status}`;
    } catch (e) {
      if (i === 3) return `error ${e.name}`;
    }
  }
  return 'rate limited';
}

// Results are kept in .cache/link-status.json; a link that opened in the last 7 days is not asked again,
// so a run cut short by Google's rate limit carries on where it stopped. ALL=1 checks everything again.
const STATUS_FILE = '.cache/link-status.json';
const known = existsSync(STATUS_FILE) && process.env.ALL !== '1' ? JSON.parse(readFileSync(STATUS_FILE, 'utf8')) : {};
const WEEK = 7 * 24 * 3600 * 1000;
const fresh = (k) => k && k.status === 'ok' && Date.now() - k.at < WEEK;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const todo = targets.filter((t) => !fresh(known[t.check]));
console.log(`${targets.length} links, ${targets.length - todo.length} opened in the last week, checking ${todo.length} (one at a time, gently)`);
let stopped = false;
for (const [n, t] of todo.entries()) {
  if (stopped) break;
  let st = await status(t.check);
  if (st === 'rate limited') {
    console.log('Google asked to slow down: waiting 10 minutes');
    await sleep(10 * 60 * 1000);
    st = await status(t.check);
    if (st === 'rate limited') {
      console.log('still limited: stopping here. Run the script again later; it carries on from this link.');
      stopped = true;
      break;
    }
  }
  known[t.check] = { status: st, at: Date.now() };
  if ((n + 1) % 100 === 0) {
    console.log(`${n + 1} / ${todo.length}`);
    writeFileSync(STATUS_FILE, JSON.stringify(known));
  }
  await sleep(t.check.includes('drive.google.com') ? 1500 : 300);
}
writeFileSync(STATUS_FILE, JSON.stringify(known));
for (const t of targets) results.push({ ...t, status: known[t.check]?.status ?? 'not checked yet' });

const bad = results.filter((r) => r.status !== 'ok');
const broken = bad.filter((r) => r.status !== 'not checked yet').length;
const byStatus = {};
for (const r of results) byStatus[r.status] = (byStatus[r.status] ?? 0) + 1;
writeFileSync('.cache/dead-links.json', JSON.stringify(bad, null, 1));
const md = [
  '# Links that do not open',
  '',
  `Checked ${new Date().toISOString().slice(0, 10)} by \`node scripts/check-links.mjs\`: ${results.length} links, ${broken} not working${bad.length > broken ? `, ${bad.length - broken} not checked yet (run the script again later)` : ''}.`,
  '',
  Object.entries(byStatus).map(([s, n]) => `- ${s}: ${n}`).join('\n'),
  '',
  '"private" means the Drive file or folder exists but is not shared with "Anyone with the link". "missing" means it was deleted. Fix the sharing, or delete the entry in the admin page.',
  '',
  '| Collection | Doc id | Name | Kind | Status | Link |',
  '|---|---|---|---|---|---|',
  ...bad.sort((a, b) => a.col.localeCompare(b.col) || a.name.localeCompare(b.name)).map((r) => `| ${r.col} | ${r.id} | ${r.name.replace(/\|/g, '/')} | ${r.kind} | ${r.status} | ${r.url} |`),
  '',
].join('\n');
writeFileSync('DEAD-LINKS.md', md);
console.log(`checked ${results.length} links:`, byStatus, '→ DEAD-LINKS.md');
