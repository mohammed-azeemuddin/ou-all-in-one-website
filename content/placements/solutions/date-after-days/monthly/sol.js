const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
let [d, m, y] = data[0].split('.').map(Number);
let n = Number(data[1]);

const isLeap = (yr) => (yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0;
function daysIn(mo, yr) {
  if (mo === 2) return isLeap(yr) ? 29 : 28;
  return [4, 6, 9, 11].includes(mo) ? 30 : 31;
}

// While n goes past the end of this month, jump to the 1st of the next month.
while (d + n > daysIn(m, y)) {
  n -= daysIn(m, y) - d + 1;     // days used to reach the 1st of next month
  d = 1;
  if (++m > 12) { m = 1; y++; }
}
d += n;                          // the rest fits inside this month
const two = (x) => String(x).padStart(2, '0');
console.log(`${two(d)}.${two(m)}.${String(y).padStart(4, '0')}`);
