const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];

// The base element i suggests: its value minus its distance to the nearer end.
const base = [];
for (let i = 0; i < n; i++) base.push(data[1 + i] - Math.min(i, n - 1 - i));

let best = 0;
for (let i = 0; i < n; i++) {
  // Count the elements that already fit a mountain with this base.
  let count = 0;
  for (let j = 0; j < n; j++) if (base[j] === base[i]) count++;
  best = Math.max(best, count);
}
console.log(n - best);
