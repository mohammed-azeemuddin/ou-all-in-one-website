const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const R = Number(data[0]), C = Number(data[1]);
const grid = data.slice(2, 2 + R);
const MOD = 1000000007;

// prev = the row above, cur = the row being filled (1-based, index 0 is a zero border).
let prev = new Array(C + 1).fill(0);
for (let r = 0; r < R; r++) {
  const cur = new Array(C + 1).fill(0);
  for (let c = 1; c <= C; c++) {
    if (grid[r][c - 1] === '#') continue;            // blocked: stays 0
    if (r === 0 && c === 1) cur[c] = 1;              // the start
    else cur[c] = (prev[c] + cur[c - 1] + prev[c - 1]) % MOD;
  }
  prev = cur;                                        // this row is the row above for the next one
}
console.log(prev[C]);
