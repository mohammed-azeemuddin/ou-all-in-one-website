const s = require('fs').readFileSync(0, 'utf8').trim();
const n = Number(s);
const d = s.length;   // number of digits

let total = 0;
for (const ch of s) {
  const digit = Number(ch);
  // Raise the digit to the power d by multiplying it d times.
  let power = 1;
  for (let k = 0; k < d; k++) power *= digit;
  total += power;
}
console.log(total === n ? 'YES' : 'NO');
