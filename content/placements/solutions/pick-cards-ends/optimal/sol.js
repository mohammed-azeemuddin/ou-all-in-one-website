const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, r] = input.slice(0, 3).map(Number);
const cards = input.slice(3, 3 + n).map(Number);

let total = 0;
for (let i = 0; i < k; i++) total += cards[i];          // start: all k cards from the left
let best = total;
for (let right = 1; right <= Math.min(r, k); right++) {
  total += cards[n - right] - cards[k - right];         // swap one left card for one right card
  best = Math.max(best, total);
}
console.log(best);
