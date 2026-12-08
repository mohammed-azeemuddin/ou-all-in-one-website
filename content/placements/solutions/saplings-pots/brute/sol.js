const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), m = Number(input[1]);
const saplings = input.slice(2, 2 + n).map(Number).sort((x, y) => x - y);
const pots = input.slice(2 + n, 2 + n + m).map(Number);

const used = new Array(m).fill(false);
let count = 0;
for (const r of saplings) {                    // narrowest sapling first
  let pick = -1;
  for (let j = 0; j < m; j++)                  // look at every pot for the narrowest one that fits
    if (!used[j] && r <= pots[j] && pots[j] <= 2 * r)
      if (pick === -1 || pots[j] < pots[pick]) pick = j;
  if (pick !== -1) {
    used[pick] = true;
    count++;
  }
}
console.log(count);
