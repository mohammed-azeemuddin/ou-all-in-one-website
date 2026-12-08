const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
// R and B are at most 10^14, well inside the safe range of a JS number.
const n = Number(input[0]);
const R = Number(input[1 + 2 * n]);
let B = Number(input[2 + 2 * n]);

let count = 0;
const need = [];   // bonus stickers each helpable customer still needs
for (let i = 0; i < n; i++) {
  const s = Number(input[1 + 2 * i]), e = Number(input[2 + 2 * i]);
  if (s >= R) count++;                     // already has enough
  else if (R - s <= e) need.push(R - s);   // can be helped within the personal limit
}

need.sort((x, y) => x - y);                // cheapest customers first
for (const x of need) {
  if (x > B) break;
  B -= x;
  count++;
}
console.log(count);
