const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const w = input.slice(1, 1 + n);
const [ca, cb, d] = input.slice(1 + n, 4 + n);
const MOD = 1000000007;

const pre = new Array(n + 1).fill(0);   // pre[i] = weight of containers 0..i-1
for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + w[i];

// memo[i][a] = answer of go(i, a), or -1 if not worked out yet.
const memo = [];
for (let i = 0; i <= n; i++) memo.push(new Int32Array(Math.min(ca, pre[n]) + 1).fill(-1));

function go(i, a) {
  // Containers 0..i-1 are loaded: ship A has a, ship B has the rest.
  const b = pre[i] - a;
  if (a > ca || b > cb) return 0;      // loads only grow, so this can never be fixed
  if (i === n) return Math.abs(a - b) < d ? 1 : 0;
  if (memo[i][a] === -1)
    // Container i goes on ship A, or on ship B.
    memo[i][a] = (go(i + 1, a + w[i]) + go(i + 1, a)) % MOD;
  return memo[i][a];
}

console.log(go(0, 0));
