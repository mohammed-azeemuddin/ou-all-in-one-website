const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);
const s = data[1];
const [cash, A, B] = data.slice(2, 5).map(Number);
const MOD = 1000000007;

const ones = [], zeros = [];                   // highest position first
for (let i = 0; i < n; i++) (s[i] === '1' ? ones : zeros).push(i);

let best = s;
// Try every number of swaps w and every number of flips f that we can pay for.
for (let w = 0; w <= Math.min(ones.length, zeros.length); w++) {
  if (w * A > cash) break;
  const mostFlips = Math.min(ones.length - w, Math.floor((cash - w * A) / B));
  for (let f = 0; f <= mostFlips; f++) {
    const bits = s.split('');
    for (let k = 0; k < w + f; k++) bits[ones[k]] = '0';                       // clear the top w + f ones
    for (let k = zeros.length - w; k < zeros.length; k++) bits[zeros[k]] = '1'; // swapped 1s land on the lowest zeros
    const t = bits.join('');
    if (t < best) best = t;                    // same length, so string order = number order
  }
}

let value = 0;
for (const ch of best) value = (value * 2 + Number(ch)) % MOD;
console.log(value);
