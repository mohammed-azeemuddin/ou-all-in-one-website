const parts = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
let n = BigInt(parts[0]);            // up to 10^18, more than 2^53
const b = BigInt(parts[1]);
const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

if (n === 0n) {
  console.log('0');
} else {
  let out = '';
  while (n > 0n) {
    out = DIGITS[Number(n % b)] + out;   // the last digit in base b goes in front
    n /= b;                              // remove it
  }
  console.log(out);
}
