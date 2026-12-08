const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

let odd = 0, even = 1;                   // prefix sums seen so far; the empty prefix (0) is even
let s = 0, count = 0;
for (const x of a) {
  s += x;
  if (s % 2 !== 0) {                     // -3 % 2 is -1, so test !== 0
    count += even;                       // odd - even = odd
    odd++;
  } else {
    count += odd;                        // even - odd = odd
    even++;
  }
}
console.log(count);
