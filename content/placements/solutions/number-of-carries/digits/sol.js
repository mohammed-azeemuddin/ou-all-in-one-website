// 10^18 is bigger than 2^53, so use BigInt to keep every digit exact.
let [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(BigInt);

let carry = 0;
let count = 0;
while (a > 0n || b > 0n) {
  const s = Number(a % 10n) + Number(b % 10n) + carry;   // last digits plus the carry from the right
  carry = s >= 10 ? 1 : 0;
  count += carry;
  a /= 10n;                                              // drop the last digit
  b /= 10n;
}
console.log(count);
