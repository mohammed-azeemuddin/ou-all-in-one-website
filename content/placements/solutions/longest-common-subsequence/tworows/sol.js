const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const m = b.length;

// Row i of the table only needs row i - 1, so keep just two rows.
let prev = new Array(m + 1).fill(0), cur = new Array(m + 1).fill(0);
for (const x of a) {
  for (let j = 1; j <= m; j++) {
    if (x === b[j - 1]) cur[j] = prev[j - 1] + 1;    // match: extend
    else cur[j] = Math.max(prev[j], cur[j - 1]);     // drop a character
  }
  [prev, cur] = [cur, prev];                         // this row becomes the previous one
}
console.log(prev[m]);
