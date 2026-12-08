const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);

// LCS of a[i..] and b[j..]
function lcs(i, j) {
  if (i === a.length || j === b.length) return 0;          // one string is used up
  if (a[i] === b[j]) return 1 + lcs(i + 1, j + 1);         // take this matching character
  return Math.max(lcs(i + 1, j), lcs(i, j + 1));           // skip a character from a, or from b
}

console.log(lcs(0, 0));
