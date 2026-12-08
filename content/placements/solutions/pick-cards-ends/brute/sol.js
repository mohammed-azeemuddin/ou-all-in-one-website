const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, r] = input.slice(0, 3).map(Number);
const cards = input.slice(3, 3 + n).map(Number);

let best = -Infinity;
for (let right = 0; right <= Math.min(r, k); right++) {   // cards taken from the right
  const left = k - right;                                 // the rest come from the left
  let total = 0;
  for (let i = 0; i < left; i++) total += cards[i];       // add them up one by one
  for (let i = n - right; i < n; i++) total += cards[i];
  best = Math.max(best, total);
}
console.log(best);
