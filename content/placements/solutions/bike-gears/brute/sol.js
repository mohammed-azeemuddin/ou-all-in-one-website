const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [n, G, s] = input.slice(0, 3).map(Number);
const slope = [], length = [];
for (let i = 0; i < n; i++) {
  slope.push(Number(input[3 + 2 * i]));
  length.push(Number(input[4 + 2 * i]));
}

// cheapest cost of segments 0..i, riding segment i in gear h
function cost(i, h) {
  const ride = Math.abs(slope[i] - h) * length[i];
  if (i === 0) return ride;                          // no gear change before it
  let best = Infinity;
  for (let g = 1; g <= G; g++)                       // try every gear for the segment before
    best = Math.min(best, cost(i - 1, g) + s * Math.abs(g - h));
  return ride + best;
}

let best = Infinity;
for (let h = 1; h <= G; h++) best = Math.min(best, cost(n - 1, h));
console.log(best);
