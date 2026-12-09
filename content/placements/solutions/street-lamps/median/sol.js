const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(s => s.length).map(Number);
const n = data[0], g = data[1];
const p = data.slice(2, 2 + n).sort((a, b) => a - b);

// The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
const b = p.map((v, i) => v - i * g).sort((a, b) => a - b);

// The sum of distances to x is smallest at the median.
const x = b[Math.floor(n / 2)];
let cost = 0;
for (const v of b) cost += Math.abs(v - x);
console.log(String(cost));
