const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

// cur = best sum of a subarray that ends at the current index.
let cur = a[0], best = a[0];
for (let i = 1; i < n; i++) {
  cur = Math.max(a[i], cur + a[i]);   // start fresh at a[i], or extend the previous run
  best = Math.max(best, cur);
}
console.log(best);
