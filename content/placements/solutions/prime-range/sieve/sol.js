const [L, R] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

// Sieve of Eratosthenes up to R: composite[x] becomes 1 for every non-prime.
const composite = new Uint8Array(R + 1);
composite[0] = 1;
if (R >= 1) composite[1] = 1;
for (let p = 2; p * p <= R; p++) {
  if (!composite[p]) {
    for (let m = p * p; m <= R; m += p) composite[m] = 1;   // cross out the multiples of p
  }
}
const primes = [];
for (let x = L; x <= R; x++) if (!composite[x]) primes.push(x);
console.log(primes.length ? primes.join(' ') : '-1');
