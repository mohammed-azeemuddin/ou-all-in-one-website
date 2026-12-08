const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const MOD = 1000000007;

function valid(outs) {
  // Build the tiling column by column from the chosen outs and check every rule.
  let cov = 0, sq = 0;
  for (let col = 0; col < n; col++) {
    const out = outs[col];
    if (out & cov) return false;               // that cell is already covered
    if (out && col === n - 1) return false;    // a domino cannot stick out of the board
    const rest = 3 & ~cov & ~out;              // cells still empty in this column
    if (rest === 3) sq = 0;                    // both empty: one vertical domino
    else if (rest & sq) return false;          // a square beside a square on the left
    else sq = rest;
    cov = out;
  }
  return true;
}

// outs[col] = rows where a horizontal domino starts in column col (0 to 3).
// Count up like an odometer through all 4^N choices.
const outs = new Array(n).fill(0);
let ways = 0;
while (true) {
  if (valid(outs)) ways = (ways + 1) % MOD;
  let i = n - 1;
  while (i >= 0 && outs[i] === 3) outs[i--] = 0;
  if (i < 0) break;                            // tried every choice
  outs[i]++;
}
console.log(ways);
