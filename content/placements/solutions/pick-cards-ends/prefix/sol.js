const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, r] = input.slice(0, 3).map(Number);
const cards = input.slice(3, 3 + n).map(Number);

const pre = new Array(n + 1).fill(0);           // pre[i] = sum of the first i cards
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + cards[i - 1];

let best = -Infinity;
for (let right = 0; right <= Math.min(r, k); right++) {   // try every count of cards taken from the right
  const left = k - right;
  const total = pre[left] + (pre[n] - pre[n - right]);
  best = Math.max(best, total);
}
console.log(best);
