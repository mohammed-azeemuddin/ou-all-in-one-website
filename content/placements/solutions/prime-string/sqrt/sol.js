const s = require('fs').readFileSync(0, 'utf8').trim();

function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++)        // a divisor above sqrt(n) pairs with one below it
    if (n % d === 0) return false;
  return true;
}

let asciiSum = 0;
for (let i = 0; i < s.length; i++) asciiSum += s.charCodeAt(i);   // add up the ASCII codes
console.log(isPrime(s.length) && isPrime(asciiSum) ? 'Yes' : 'No');
