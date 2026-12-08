const [n, k] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const MOD = 1000000007;

let ways = new Array(n + 1).fill(1);     // ways[v]: arrays of length 1 ending in v
ways[0] = 0;
for (let step = 1; step < k; step++) {   // add one more element, k - 1 times
  const next = new Array(n + 1).fill(0);
  for (let v = 1; v <= n; v++) {
    if (ways[v] === 0) continue;
    for (let m = v; m <= n; m += v)       // an array ending in v can continue with any multiple
      next[m] = (next[m] + ways[v]) % MOD;
  }
  ways = next;
}
let answer = 0;
for (let v = 1; v <= n; v++) answer = (answer + ways[v]) % MOD;
console.log(answer);
