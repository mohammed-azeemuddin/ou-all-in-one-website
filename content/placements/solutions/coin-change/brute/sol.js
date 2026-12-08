const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const coins = input.slice(1, 1 + n);
const amount = input[1 + n];

// fewest coins that make exactly x (Infinity if it cannot be made)
function fewest(x) {
  if (x === 0) return 0;
  let best = Infinity;
  for (const v of coins)             // try every coin as the last one
    if (v <= x) best = Math.min(best, 1 + fewest(x - v));
  return best;
}

const ans = fewest(amount);
console.log(ans === Infinity ? -1 : ans);
