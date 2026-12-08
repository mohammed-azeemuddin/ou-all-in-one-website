const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const r = data[0], c = data[1];
// Store the whole grid as an array of rows.
const grid = [];
for (let i = 0; i < r; i++) grid.push(data.slice(2 + i * c, 2 + (i + 1) * c));

let best = 0, answer = -1;      // -1 stays if the grid has no 1s
for (let i = 0; i < r; i++) {
  const ones = grid[i].reduce((s, x) => s + x, 0);
  if (ones > best) {            // strictly more, so ties keep the smaller row
    best = ones;
    answer = i + 1;
  }
}
console.log(answer);
