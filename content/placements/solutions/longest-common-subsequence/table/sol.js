const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = a.length, m = b.length;

// dp[i][j] = LCS of the first i characters of a and the first j characters of b
const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;   // match: extend
    else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);        // drop a character
  }
}
console.log(dp[n][m]);
