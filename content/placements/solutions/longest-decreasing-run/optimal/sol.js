const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

let best = 1, cur = 1;                   // cur = length of the decreasing run ending here
for (let i = 1; i < n; i++) {
  if (a[i] < a[i - 1]) cur++;            // the run continues
  else cur = 1;                          // broken: a new run starts here
  best = Math.max(best, cur);
}
console.log(best);
