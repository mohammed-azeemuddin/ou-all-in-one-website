const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);

// Lower each segment only as much as needed and remember the largest drop.
let need = 0;
let cur = h[0];
for (let i = 1; i < n; i++) {
  const nw = Math.min(h[i], cur - 1); // as high as possible, but below the previous one
  need = Math.max(need, h[i] - nw);
  cur = nw;
}

// T days can make any drop from 0 to 2^T - 1 (2 ** days, since days can pass 31).
let days = 0;
while (2 ** days - 1 < need) days++;
console.log(days);
