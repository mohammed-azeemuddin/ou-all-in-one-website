const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

let best = a[0];
// Try every start. Extending the end one step at a time keeps a running sum.
for (let start = 0; start < n; start++) {
  let total = 0;
  for (let end = start; end < n; end++) {
    total += a[end];
    if (total > best) best = total;
  }
}
console.log(best);
