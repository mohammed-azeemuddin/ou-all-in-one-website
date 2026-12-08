const s = require('fs').readFileSync(0, 'utf8').trim();
const n = s.length;

let best = 0;
for (let i = 0; i < n; i++) {           // every start
  let balance = 0;                      // (number of 1s) - (number of 0s) in s[i..j]
  for (let j = i; j < n; j++) {         // every end, growing the substring
    balance += s[j] === '1' ? 1 : -1;
    if (balance === 0) best = Math.max(best, j - i + 1);
  }
}
console.log(best);
