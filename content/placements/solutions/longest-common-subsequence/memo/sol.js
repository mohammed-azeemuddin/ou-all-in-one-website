const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = a.length, m = b.length;
const memo = Array.from({ length: n }, () => new Array(m).fill(-1));   // -1 = not solved yet

// LCS of a[i..] and b[j..]
function lcs(i, j) {
  if (i === n || j === m) return 0;                  // one string is used up
  if (memo[i][j] !== -1) return memo[i][j];          // already solved
  let ans;
  if (a[i] === b[j]) ans = 1 + lcs(i + 1, j + 1);    // take this matching character
  else ans = Math.max(lcs(i + 1, j), lcs(i, j + 1));
  memo[i][j] = ans;                                  // write it down
  return ans;
}

console.log(lcs(0, 0));
