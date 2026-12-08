const n = Number(require('fs').readFileSync(0, 'utf8').trim());
let prime = n > 1;                         // 1 is not prime
for (let d = 2; prime && d < n; d++)       // try every divisor from 2 to n - 1
  if (n % d === 0) prime = false;
console.log(prime ? 'YES' : 'NO');
