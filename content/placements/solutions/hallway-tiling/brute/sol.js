const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const L = Number(input[0]);
const MOD = 1000000007;
const START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)

// Build every tile sequence one tile at a time, using a stack instead of recursion.
const stack = [[0, START]];                  // (metres covered so far, last tile)
let count = 0;
while (stack.length > 0) {
  const [pos, last] = stack.pop();
  if (pos === L) {
    if (last !== NEED) count = (count + 1) % MOD;   // the row may not end with a waiting 3
    continue;
  }
  stack.push([pos + 1, ONE]);                // a 1 can always go next
  if (pos + 3 <= L && last !== NEED) stack.push([pos + 3, last === ONE ? OK : NEED]);
}
console.log(count);
