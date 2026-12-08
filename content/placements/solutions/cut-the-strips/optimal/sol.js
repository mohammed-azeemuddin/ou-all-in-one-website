const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, k, L] = input.slice(0, 3).map(Number);
const lengths = input.slice(3, 3 + n).map(Number);

const exact = [];                    // strips that are an exact multiple of L: m pieces for m - 1 cuts
let pool = 0;                        // cuts that give exactly one piece each (at most 1e14, safe)
for (const x of lengths) {
  if (x % L === 0) exact.push(x / L);
  else pool += Math.floor(x / L);
}
exact.sort((p, q) => p - q);

let total = 0, cuts = k;
for (const m of exact) {             // finish the cheapest exact strips first
  if (m - 1 <= cuts) {
    cuts -= m - 1;
    total += m;
  } else {
    pool += m - 1;                   // cannot finish it, but its cuts still give one piece each
  }
}
console.log(total + Math.min(cuts, pool));   // spend the cuts that are left
