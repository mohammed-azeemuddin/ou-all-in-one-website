const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];

const tails = [];   // tails[k] = smallest number that ends an increasing subsequence of length k + 1
for (let i = 1; i <= n; i++) {
  const x = input[i];
  // binary search for the first tail >= x
  let lo = 0, hi = tails.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (tails[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  tails[lo] = x;     // replace it, or append when lo == tails.length
}
console.log(tails.length);
