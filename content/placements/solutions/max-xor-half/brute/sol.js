const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const half = Math.floor(n / 2);

// Largest XOR we can finish with, deciding numbers i, i+1, ... with `taken` already chosen.
function bestFrom(i, taken, x) {
  if (i === n) return x;
  let best = bestFrom(i + 1, taken, x);                                  // skip a[i]
  if (taken < half) best = Math.max(best, bestFrom(i + 1, taken + 1, x ^ a[i]));  // take a[i]
  return best;
}

console.log(bestFrom(0, 0, 0));
