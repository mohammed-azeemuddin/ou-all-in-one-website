const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const coins = input.slice(1, 1 + n);
const amount = input[1 + n];
const memo = new Array(amount + 1).fill(-1);   // memo[x] = fewest(x), or -1 if not solved yet

// fewest coins that make exactly x (Infinity if it cannot be made)
function fewest(x) {
  if (x === 0) return 0;
  if (memo[x] !== -1) return memo[x];          // already solved
  let best = Infinity;
  for (const v of coins)                       // try every coin as the last one
    if (v <= x) best = Math.min(best, 1 + fewest(x - v));
  memo[x] = best;                              // write it down
  return best;
}

const ans = fewest(amount);
console.log(ans === Infinity ? -1 : ans);
