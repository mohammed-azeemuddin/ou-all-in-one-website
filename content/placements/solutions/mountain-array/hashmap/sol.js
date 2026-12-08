const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];

// Count how many elements suggest each base.
const count = new Map();
let best = 0;
for (let i = 0; i < n; i++) {
  const b = data[1 + i] - Math.min(i, n - 1 - i); // the base element i suggests
  const c = (count.get(b) || 0) + 1;
  count.set(b, c);
  best = Math.max(best, c);
}
console.log(n - best);
