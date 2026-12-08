const s = require('fs').readFileSync(0, 'utf8').trim();
const n = s.length;

const out = [];
for (let i = 0; i < n; i++) {
  // count how far s[i] repeats, starting at i (this is redone inside every run)
  let j = i;
  while (j < n && s[j] === s[i]) j++;
  if (i === 0 || s[i] !== s[i - 1]) out.push(s[i] + (j - i));   // only the start of a run is written out
}
console.log(out.join(''));
