const s = require('fs').readFileSync(0, 'utf8').trim();

const first = new Map([[0, -1]]);   // first index where the running total was t (0 before the string)
let total = 0;                      // +1 for every '1', -1 for every '0'
let best = 0;
for (let i = 0; i < s.length; i++) {
  total += s[i] === '1' ? 1 : -1;
  if (first.has(total)) best = Math.max(best, i - first.get(total));   // the part after it is balanced
  else first.set(total, i);
}
console.log(best);
