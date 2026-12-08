const [n, m] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let divisible = 0;   // sum of the multiples of n
let others = 0;      // sum of everything else (stays below 2^53, so plain numbers are exact)
for (let x = 1; x <= m; x++) {
  if (x % n === 0) divisible += x;
  else others += x;
}
console.log(Math.abs(divisible - others));
