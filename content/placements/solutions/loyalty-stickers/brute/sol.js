const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
// R and B are at most 10^14, well inside the safe range of a JS number.
const n = Number(input[0]);
const R = Number(input[1 + 2 * n]);
const B = Number(input[2 + 2 * n]);

let count = 0;
const need = [];   // bonus stickers each helpable customer still needs
for (let i = 0; i < n; i++) {
  const s = Number(input[1 + 2 * i]), e = Number(input[2 + 2 * i]);
  if (s >= R) count++;                     // already has enough
  else if (R - s <= e) need.push(R - s);   // can be helped within the personal limit
}

// Try every group of helpable customers. chosen works like a binary counter:
// 0 0 0, 0 0 1, 0 1 0, ... until every group has been tried.
const m = need.length;
const chosen = new Array(m).fill(0);
let most = 0;
while (true) {
  let cost = 0, size = 0;
  for (let i = 0; i < m; i++)
    if (chosen[i]) { cost += need[i]; size++; }
  if (cost <= B) most = Math.max(most, size);
  let i = m - 1;
  while (i >= 0 && chosen[i] === 1) chosen[i--] = 0;
  if (i < 0) break;                        // tried every group
  chosen[i] = 1;
}
console.log(count + most);
