const parts = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = BigInt(parts[0]);          // up to 10^18, more than 2^53
const b = Number(parts[1]);
const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const digits = [0];                  // the number 0 in base b, last digit at the end
for (let step = 0n; step < n; step++) {   // add 1, n times
  let i = digits.length - 1;
  while (i >= 0 && digits[i] === b - 1) {
    digits[i] = 0;                   // this digit rolls over, carry to the left
    i--;
  }
  if (i < 0) digits.unshift(1);      // the carry made a new leading digit
  else digits[i]++;
}
console.log(digits.map(d => DIGITS[d]).join(''));
