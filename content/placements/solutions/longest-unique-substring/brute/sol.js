const s = require('fs').readFileSync(0, 'utf8').trim();
const n = s.length;
let best = 0;

// Try every substring s[i..j]; it has no repeats when its set is as long as the substring.
for (let i = 0; i < n; i++) {
  for (let j = i; j < n; j++) {
    if (new Set(s.slice(i, j + 1)).size === j - i + 1) best = Math.max(best, j - i + 1);
  }
}
console.log(best);
