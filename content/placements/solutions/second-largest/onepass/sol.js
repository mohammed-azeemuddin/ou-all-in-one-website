const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];

let first = -Infinity;    // largest value so far
let second = -Infinity;   // largest value strictly smaller than first
for (let i = 1; i <= n; i++) {
  const x = data[i];
  if (x > first) {
    second = first;       // the old largest drops to second place
    first = x;
  } else if (x < first && x > second) {
    second = x;           // equal to first is skipped: we want distinct values
  }
}
console.log(second === -Infinity ? -1 : second);
