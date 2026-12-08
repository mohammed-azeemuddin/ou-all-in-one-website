const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const R = Number(data[0]), C = Number(data[1]);
const grid = data.slice(2, 2 + R);
const MOD = 1000000007;
const memo = Array.from({ length: R }, () => new Array(C).fill(-1));   // -1 means not worked out yet

// Paths from the top-left cell to (r, c).
function ways(r, c) {
  if (r < 0 || c < 0 || grid[r][c] === '#') return 0;
  if (r === 0 && c === 0) return 1;
  if (memo[r][c] === -1) {
    // The last step came from above, from the left, or diagonally from up-left.
    memo[r][c] = (ways(r - 1, c) + ways(r, c - 1) + ways(r - 1, c - 1)) % MOD;
  }
  return memo[r][c];
}

console.log(ways(R - 1, C - 1));
