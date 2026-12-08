const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const w = input.slice(1, 1 + n);
const [ca, cb, d] = input.slice(1 + n, 4 + n);
const MOD = 1000000007;

function go(i, a, b) {
  // Containers 0..i-1 are loaded: ship A has a, ship B has b.
  if (i === n) return (a <= ca && b <= cb && Math.abs(a - b) < d) ? 1 : 0;
  // Container i goes on ship A, or on ship B.
  return (go(i + 1, a + w[i], b) + go(i + 1, a, b + w[i])) % MOD;
}

console.log(go(0, 0, 0));
