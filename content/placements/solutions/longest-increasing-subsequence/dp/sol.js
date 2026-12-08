const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

const dp = new Array(n).fill(1);    // dp[i] = longest increasing subsequence that ends at a[i]
for (let i = 0; i < n; i++)
  for (let j = 0; j < i; j++)
    if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);   // put a[i] after the one ending at a[j]
console.log(Math.max(...dp));
