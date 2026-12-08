const [L, R] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++)        // a divisor above sqrt(n) pairs with one below it
    if (n % d === 0) return false;
  return true;
}

const primes = [];
for (let x = L; x <= R; x++) if (isPrime(x)) primes.push(x);   // test every number in the range
console.log(primes.length ? primes.join(' ') : '-1');
