const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const R = Number(data[0]), C = Number(data[1]);
const grid = data.slice(2, 2 + R);
const MOD = 1000000007;

// w[r][c] = paths to cell (r, c), 1-based; row 0 and column 0 are zeros so edges need no special case.
const w = Array.from({ length: R + 1 }, () => new Array(C + 1).fill(0));
for (let r = 1; r <= R; r++) {
  for (let c = 1; c <= C; c++) {
    if (grid[r - 1][c - 1] === '#') continue;          // blocked: stays 0
    if (r === 1 && c === 1) w[r][c] = 1;               // the start
    else w[r][c] = (w[r - 1][c] + w[r][c - 1] + w[r - 1][c - 1]) % MOD;
  }
}
console.log(w[R][C]);
