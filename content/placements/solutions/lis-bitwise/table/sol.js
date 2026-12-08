const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

// best[i] = longest valid subsequence that ends at a[i]
const best = new Array(n).fill(1);
for (let i = 0; i < n; i++)
  for (let j = 0; j < i; j++)
    if (a[j] < a[i] && (a[j] & a[i]) * 2 < (a[j] | a[i]))
      best[i] = Math.max(best[i], best[j] + 1);
console.log(Math.max(...best));
