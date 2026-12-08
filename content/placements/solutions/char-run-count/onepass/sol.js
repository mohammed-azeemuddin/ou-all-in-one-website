const s = require('fs').readFileSync(0, 'utf8').trim();
const n = s.length;

const out = [];
let count = 1;                          // length of the current run so far
for (let i = 1; i <= n; i++) {
  if (i < n && s[i] === s[i - 1]) {
    count++;                            // the run goes on
  } else {
    out.push(s[i - 1] + count);         // the run ended at i - 1: write it out
    count = 1;
  }
}
console.log(out.join(''));
