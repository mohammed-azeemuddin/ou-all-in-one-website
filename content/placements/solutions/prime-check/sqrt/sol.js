const n = Number(require('fs').readFileSync(0, 'utf8').trim());
let prime = n > 1;                              // 1 is not prime
for (let d = 2; prime && d * d <= n; d++)       // a divisor pair always has one side <= sqrt(n)
  if (n % d === 0) prime = false;
console.log(prime ? 'YES' : 'NO');
