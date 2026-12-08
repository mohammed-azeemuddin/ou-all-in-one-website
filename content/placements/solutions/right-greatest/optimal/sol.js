const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

const out = new Array(n);
let best = -1;                         // greatest element seen so far, walking from the right
for (let i = n - 1; i >= 0; i--) {
  out[i] = best;                       // everything on the right of i has been seen
  best = Math.max(best, a[i]);
}
console.log(out.join(' '));
