const n = Number(require('fs').readFileSync(0, 'utf8').trim());

// Square-and-multiply: about log2(exp) steps instead of exp steps.
function power(base, exp) {
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= base;
    base *= base;
    exp = Math.floor(exp / 2);
  }
  return result;
}

// Count the digits (0 still has one digit).
let d = 1;
for (let m = Math.floor(n / 10); m > 0; m = Math.floor(m / 10)) d++;

// Peel off digits with % 10 and add digit^d.
let total = 0, m = n;
do {
  total += power(m % 10, d);
  m = Math.floor(m / 10);
} while (m > 0);
console.log(total === n ? 'YES' : 'NO');
