const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, k] = data;
const B = 30; // every value is at most 10^9 < 2^30, so bit operations are safe

// ones[b] = how many A values have a 1 in bit b.
const ones = new Array(B).fill(0);
for (let i = 2; i < 2 + n; i++) {
  const v = data[i];
  for (let b = 0; b < B; b++) ones[b] += (v >> b) & 1;
}

function xorSum(x) {
  // Bit b of x decides which values give a 1 in that bit of the XOR.
  // Multiply by 2 ** b instead of shifting: the total can pass 2^31.
  let total = 0;
  for (let b = 0; b < B; b++) {
    const count = (x >> b) & 1 ? n - ones[b] : ones[b];
    total += count * 2 ** b;
  }
  return total;
}

// Best choice with no limit: set a bit when most values have a 0 there.
let unlimited = 0;
for (let b = 0; b < B; b++) if (n - ones[b] > ones[b]) unlimited |= 1 << b;

// Candidates: K itself, or K's higher bits, a 0 where K has a 1, and the unlimited choice below.
let best = xorSum(k);
for (let i = 0; i < B; i++) {
  if ((k >> i) & 1) {
    const x = ((k >> (i + 1)) << (i + 1)) | (unlimited & ((1 << i) - 1));
    best = Math.max(best, xorSum(x));
  }
}
console.log(best);
