const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
// Costs can reach 10^18, past the safe range of a JS number, so use BigInt.
const n = Number(input[0]);
const liters = input.slice(1, 1 + n).map(BigInt);
const s = BigInt(input[1 + n]), a = BigInt(input[2 + n]), b = BigInt(input[3 + n]);

let total = 0n;
for (const l of liters) {
  let best = l * a;
  // try every number of buckets k, up to just enough buckets to cover l alone
  for (let k = 0n; k <= (l + s - 1n) / s; k++) {
    const left = l - k * s;
    const cost = k * b + (left > 0n ? left : 0n) * a;
    if (cost < best) best = cost;
  }
  total += best;
}
console.log(total.toString());
