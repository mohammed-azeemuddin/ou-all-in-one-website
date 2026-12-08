const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);

// Print x with 2 decimals, rounding an exact half to even like Python and C++ do.
// (toFixed(2) rounds halves up, so 0.125 would give 0.13 instead of 0.12.)
function twoDecimals(x) {
  const [whole, frac] = x.toFixed(100).split('.');   // the exact digits of x
  let cents = BigInt(whole + frac.slice(0, 2));
  const rest = frac.slice(2);
  const half = '5' + '0'.repeat(rest.length - 1);
  if (rest > half || (rest === half && cents % 2n === 1n)) cents += 1n;
  const s = cents.toString().padStart(3, '0');
  return s.slice(0, -2) + '.' + s.slice(-2);
}

// Add price × quantity as each item is read; nothing else needs to be kept.
let total = 0;
for (let i = 0; i < n; i++) {
  const price = Number(data[2 + 3 * i]);
  const qty = Number(data[3 + 3 * i]);
  total += price * qty;
}
console.log(twoDecimals(total / n));
