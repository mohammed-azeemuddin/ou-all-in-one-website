const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, k] = data;
const a = data.slice(2, 2 + n);

// Try every allowed x and add up the XORs.
// Values are below 2^30, so x ^ v is safe; the total stays below 2^53.
let best = 0;
for (let x = 0; x <= k; x++) {
  let total = 0;
  for (const v of a) total += x ^ v;
  best = Math.max(best, total);
}
console.log(best);
