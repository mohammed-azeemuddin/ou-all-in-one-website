const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), m = Number(input[1]);
const saplings = input.slice(2, 2 + n).map(Number).sort((x, y) => x - y);
const pots = input.slice(2 + n, 2 + n + m).map(Number).sort((x, y) => x - y);

let j = 0;          // next unused pot
let count = 0;
for (const r of saplings) {                    // narrowest sapling first
  while (j < m && pots[j] < r) j++;            // too narrow for this and every later sapling
  if (j < m && pots[j] <= 2 * r) {             // the narrowest pot that is wide enough fits
    count++;
    j++;
  }
}
console.log(count);
