const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const a = input[0], b = input[1];
const m = b.length;

// prev[j] = length of the longest common piece ending at the previous letter of A and B[j - 1]
let prev = new Array(m + 1).fill(0), cur = new Array(m + 1).fill(0);
let total = 0;                       // at most about 2.7e9, safe in a JS number
for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= m; j++) {
    if (a[i - 1] === b[j - 1]) {
      cur[j] = prev[j - 1] + 1;      // extend the match that ends one letter earlier
      total += cur[j];               // it gives cur[j] equal pairs ending here
    } else {
      cur[j] = 0;
    }
  }
  [prev, cur] = [cur, prev];
}
console.log(total);
