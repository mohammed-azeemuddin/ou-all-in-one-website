let [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);

const width = Math.max(a.length, b.length);
a = a.padStart(width, '0');     // put zeros in front so both have the same length
b = b.padStart(width, '0');

let carry = 0;
let count = 0;
for (let i = width - 1; i >= 0; i--) {     // last column first, like on paper
  const s = Number(a[i]) + Number(b[i]) + carry;
  carry = s >= 10 ? 1 : 0;
  count += carry;
}
console.log(count);
