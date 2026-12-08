const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, n).sort((x, y) => x - y);

// In a full sorted list, index i holds i + 1. The first index that does not is the gap.
let missing = n;                // if no gap is found, N itself is missing
for (let i = 0; i < n - 1; i++) {
  if (a[i] !== i + 1) {
    missing = i + 1;
    break;
  }
}
console.log(missing);
