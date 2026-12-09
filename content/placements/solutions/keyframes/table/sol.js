const t = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(x => x).map(Number);
const n = t[0], k = t[1];
const b = t.slice(2, 2 + n);
const INF = 1e18;

// cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
const cost = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
for (let i = 0; i < n; i++) {
  let s = 0;
  for (let j = i + 1; j <= n; j++) {
    s += Math.abs(b[j - 1] - b[i]);
    cost[i][j] = s;
  }
}

// dp[a][j] = cheapest cover of the first j frames with exactly a keyframes
const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(INF));
dp[0][0] = 0;
for (let a = 1; a <= k; a++)
  for (let j = a; j <= n; j++)
    for (let i = a - 1; i < j; i++)
      dp[a][j] = Math.min(dp[a][j], dp[a - 1][i] + cost[i][j]);
console.log(String(dp[k][n]));
