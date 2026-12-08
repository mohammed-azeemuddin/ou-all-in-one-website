const [s, d] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);

let best = '';
for (let i = 0; i < s.length; i++) {
  if (s[i] === d) {
    const candidate = s.slice(0, i) + s.slice(i + 1);   // the number without this copy of d
    if (candidate > best) best = candidate;             // same length, so text order = number order
  }
}
console.log(best);
