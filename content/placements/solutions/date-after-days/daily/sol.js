const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
let [d, m, y] = data[0].split('.').map(Number);
const n = Number(data[1]);

const isLeap = (yr) => (yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0;
function daysIn(mo, yr) {
  if (mo === 2) return isLeap(yr) ? 29 : 28;
  return [4, 6, 9, 11].includes(mo) ? 30 : 31;
}

// Turn the calendar one day at a time, n times.
for (let i = 0; i < n; i++) {
  d++;
  if (d > daysIn(m, y)) {        // past the end of the month
    d = 1;
    if (++m > 12) { m = 1; y++; }
  }
}
const two = (x) => String(x).padStart(2, '0');
console.log(`${two(d)}.${two(m)}.${String(y).padStart(4, '0')}`);
