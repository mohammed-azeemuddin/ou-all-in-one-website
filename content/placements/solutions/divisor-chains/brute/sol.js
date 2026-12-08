const [n, k] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const MOD = 1000000007;

// number of ways to finish an array whose last element is v and has `length` elements
function countWays(v, length) {
  if (length === k) return 1;
  let total = 0;
  for (let m = v; m <= n; m += v)          // the next element must be a multiple of v
    total = (total + countWays(m, length + 1)) % MOD;
  return total;
}

let answer = 0;
for (let v = 1; v <= n; v++) answer = (answer + countWays(v, 1)) % MOD;
console.log(answer);
