const s = require('fs').readFileSync(0, 'utf8').trim();
const last = new Map();   // character -> the last position where we saw it
let left = 0;             // the window s[left..i] never has a repeat
let best = 0;

for (let i = 0; i < s.length; i++) {
  const ch = s[i];
  if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;   // jump just past the old copy
  last.set(ch, i);
  best = Math.max(best, i - left + 1);
}
console.log(best);
