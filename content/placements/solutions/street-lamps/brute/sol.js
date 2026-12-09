const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(s => s.length).map(Number);
const n = data[0], g = data[1];
const p = data.slice(2, 2 + n).sort((a, b) => a - b);

// The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
const b = p.map((v, i) => v - i * g);

// Try every start x between the smallest and largest b.
let lo = Math.min(...b), hi = Math.max(...b);
let best = Infinity;
for (let x = lo; x <= hi; x++) {
  let cost = 0;
  for (let i = 0; i < n; i++) cost += Math.abs(b[i] - x);
  if (cost < best) best = cost;
}
console.log(String(best));
