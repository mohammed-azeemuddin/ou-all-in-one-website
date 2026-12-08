const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
// Costs can reach 10^18, past the safe range of a JS number, so use BigInt.
const n = Number(input[0]);
const liters = input.slice(1, 1 + n).map(BigInt);
const s = BigInt(input[1 + n]), a = BigInt(input[2 + n]), b = BigInt(input[3 + n]);
const min = (x, y) => (x < y ? x : y);

let total = 0n;
for (const l of liters) {
  const q = l / s;                               // full buckets that fit inside l
  let best = l * a;                              // only single litres
  best = min(best, q * b + (l - q * s) * a);     // q buckets + the rest in litres
  best = min(best, (q + 1n) * b);                // one extra bucket covers the rest
  total += best;
}
console.log(total.toString());
