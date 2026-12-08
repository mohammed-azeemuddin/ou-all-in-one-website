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

const m = need.length;
const used = new Array(m).fill(false);
while (true) {
  let pick = -1;
  for (let i = 0; i < m; i++)              // scan everyone for the cheapest customer not helped yet
    if (!used[i] && (pick === -1 || need[i] < need[pick])) pick = i;
  if (pick === -1 || need[pick] > B) break;   // nobody left, or even the cheapest is too expensive
  used[pick] = true;
  B -= need[pick];
  count++;
}
console.log(count);
