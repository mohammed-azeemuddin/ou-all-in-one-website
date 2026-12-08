const s = require('fs').readFileSync(0, 'utf8').trim();
const n = s.length;
let best = 0;

for (let i = 0; i < n; i++) {
  const seen = new Set();
  // Grow the substring from i until the next character is a repeat.
  for (let j = i; j < n; j++) {
    if (seen.has(s[j])) break;
    seen.add(s[j]);
  }
  best = Math.max(best, seen.size);
}
console.log(best);
