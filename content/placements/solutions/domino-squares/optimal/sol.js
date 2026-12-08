const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const MOD = 1000000007;

// dp[cov][sq]: ways to fill the columns so far, where
//   cov = rows of the current column already covered by a horizontal domino (bit 0 = top, bit 1 = bottom)
//   sq  = rows of the previous column that hold a 1 x 1 square
let dp = [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];

for (let col = 0; col < n; col++) {
  const nd = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  for (let cov = 0; cov < 4; cov++)
    for (let sq = 0; sq < 4; sq++) {
      const w = dp[cov][sq];
      if (w === 0) continue;
      for (let out = 0; out < 4; out++) {        // rows that start a horizontal domino here
        if (out & cov) continue;                 // that cell is already covered
        if (out && col === n - 1) continue;      // a domino cannot stick out of the board
        const rest = 3 & ~cov & ~out;            // cells still empty in this column
        if (rest === 3)                          // both empty: one vertical domino (two squares would touch)
          nd[out][0] = (nd[out][0] + w) % MOD;
        else if ((rest & sq) === 0)              // fill with squares, none beside a square on the left
          nd[out][rest] = (nd[out][rest] + w) % MOD;
      }
    }
  dp = nd;
}

let ans = 0;
for (let sq = 0; sq < 4; sq++) ans = (ans + dp[0][sq]) % MOD;
console.log(ans);
