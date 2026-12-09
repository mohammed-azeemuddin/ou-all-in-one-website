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

const memo = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(-1));

// cheapest cover of the first j frames with exactly `used` keyframes
function f(used, j) {
  if (used === 0) return j === 0 ? 0 : INF;
  if (j < used) return INF;
  if (memo[used][j] !== -1) return memo[used][j];
  let best = INF;
  for (let i = used - 1; i < j; i++)     // the last segment starts at frame i
    best = Math.min(best, f(used - 1, i) + cost[i][j]);
  return memo[used][j] = best;
}

console.log(String(f(k, n)));
