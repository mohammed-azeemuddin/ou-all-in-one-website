/**
 * Downloads the papers that have no local copy (Drive files in Firestore whose PDF is not in the
 * backups folder) into .cache/drive-pdfs/<source file name>, one at a time, 1.5 s apart. Files already
 * there are skipped, so it can be stopped and run again. Stops if Google answers with something that
 * is not a PDF (its "unusual traffic" or virus-scan page): wait and run again later.
 *   node scripts/repeated/download.mjs [missing.json]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const list = JSON.parse(readFileSync(process.argv[2], 'utf8')).filter((x) => x.id && x.src);
const OUT = '.cache/drive-pdfs';
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ok = 0, skipped = 0, bad = 0;
for (const [i, x] of list.entries()) {
  const file = join(OUT, x.src);
  if (existsSync(file)) { skipped++; continue; }
  let buf;
  try {
    const res = await fetch(`https://drive.google.com/uc?export=download&id=${x.id}`, { redirect: 'follow', signal: AbortSignal.timeout(60000) });
    buf = Buffer.from(await res.arrayBuffer());
    if (res.status === 404) { console.log(`missing (404): ${x.name}`); bad++; continue; }
  } catch (e) { console.log(`error ${e.name}: ${x.name}`); bad++; await sleep(5000); continue; }
  if (buf.subarray(0, 5).toString() !== '%PDF-') {
    console.log(`not a PDF (Google is limiting or the file needs a confirm page): ${x.name} at ${i + 1}/${list.length}. Stopping; run again later.`);
    break;
  }
  writeFileSync(file, buf);
  ok++;
  if (ok % 50 === 0) console.log(`${ok} downloaded (${i + 1}/${list.length})`);
  await sleep(1500);
}
console.log(`done: ${ok} downloaded, ${skipped} already there, ${bad} failed`);
