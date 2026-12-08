const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];

// The base each element suggests, sorted so equal bases sit together.
const base = [];
for (let i = 0; i < n; i++) base.push(data[1 + i] - Math.min(i, n - 1 - i));
base.sort((x, y) => x - y);

// The longest block of equal values is the most common base.
let best = 1;
let run = 1;
for (let i = 1; i < n; i++) {
  run = base[i] === base[i - 1] ? run + 1 : 1;
  best = Math.max(best, run);
}
console.log(n - best);
