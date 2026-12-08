const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const L = Number(input[0]);
const MOD = 1000000007;
const START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)

// memo[last][pos] = ways to finish the row from pos, or -1 if not worked out yet
const memo = [0, 1, 2, 3].map(() => new Array(L + 1).fill(-1));

function ways(pos, last) {
  if (pos === L) return last === NEED ? 0 : 1;      // the row may not end with a waiting 3
  if (memo[last][pos] !== -1) return memo[last][pos];
  let res = ways(pos + 1, ONE);                     // a 1 can always go next
  if (pos + 3 <= L && last !== NEED) res += ways(pos + 3, last === ONE ? OK : NEED);
  memo[last][pos] = res % MOD;
  return memo[last][pos];
}

// Fill the memo from the far end first, so the recursion never goes deep.
for (let pos = L; pos >= 1; pos--) {
  for (const last of [ONE, OK, NEED]) ways(pos, last);
}
console.log(ways(0, START));
