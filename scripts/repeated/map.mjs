import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parseName, sessionSortKey } from '../../src/lib/subjects.ts';
const slugify = (t) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'subject';
// Folder with the paper PDFs, named as in each doc's source field (first argument; default: the app repo's backups).
const B = process.argv[2] || join(process.env.HOME, 'Desktop/ou-all-in-one/backups');
const local = new Map();
for (const d of readdirSync(B)) if (d.endsWith('-pdfs')) for (const f of readdirSync(join(B, d))) local.set(f, join(B, d, f));
// Papers downloaded by scripts/repeated/download.mjs
if (existsSync('.cache/drive-pdfs')) for (const f of readdirSync('.cache/drive-pdfs')) local.set(f, join(process.cwd(), '.cache/drive-pdfs', f));
const out = {};
let miss = 0;
for (const course of ['pharmacy', 'engineering', 'bba', 'law']) {
  const p = `.cache/firestore/${course}_qp.json`;
  if (!existsSync(p)) continue;
  for (const d of JSON.parse(readFileSync(p, 'utf8')).docs) {
    const f = d.fields ?? {};
    const name = f.name?.stringValue ?? '';
    const src = basename(f.source?.stringValue ?? '');
    const pn = parseName(name);
    const key = `${course}/${slugify(pn.title)}`;
    const file = local.get(src);
    if (!file) { miss++; continue; }
    (out[key] ??= { title: pn.title, papers: [] }).papers.push({ file, session: pn.session, code: pn.code, sort: sessionSortKey(name) });
  }
}
for (const v of Object.values(out)) v.papers.sort((a, b) => b.sort - a.sort);
process.stdout.write(JSON.stringify(out));
console.error(`subjects ${Object.keys(out).length}, papers ${Object.values(out).reduce((a, v) => a + v.papers.length, 0)}, docs without a local file ${miss}`);
