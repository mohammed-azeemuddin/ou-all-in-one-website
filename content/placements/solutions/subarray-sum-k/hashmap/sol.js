const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const k = input[1 + n];

const seen = new Map([[0, 1]]);          // prefix sum -> how many times it has appeared (empty prefix = 0)
let s = 0, count = 0;
for (const x of a) {
  s += x;
  count += seen.get(s - k) || 0;         // earlier prefixes that leave exactly K for this subarray
  seen.set(s, (seen.get(s) || 0) + 1);
}
console.log(count);
