const t = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(x => x).map(Number);
const [n, a, b, p] = t;
const c = t.slice(4, 4 + n);
const INF = 1e18;

// mask[j]: bit x is set if colour x appeared an odd number of times in the first j beads
const mask = new Array(n + 1).fill(0);
for (let i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

const dp = new Array(n + 1).fill(INF);   // dp[j] = cheapest way to cut the first j beads
dp[0] = 0;
for (let j = a; j <= n; j++) {
  let best = INF;
  for (let len = a; len <= b && len <= j; len++) {
    const prev = dp[j - len];
    if (prev >= INF) continue;
    // equal masks at both ends = balanced piece
    best = Math.min(best, prev + (mask[j] === mask[j - len] ? 1 : p));
  }
  dp[j] = best;
}
console.log(String(dp[n] < INF ? dp[n] : -1));
