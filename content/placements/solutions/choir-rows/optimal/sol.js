const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, w, g] = input;
const h = input.slice(3, 3 + n).sort((x, y) => x - y);

let rows = 0;
let i = 0;             // next unused student in sorted order
let need = 0;          // smallest height allowed in the next row (up to 2 x 10^9, safe)
while (true) {
  // Skip students too short for the next row.
  while (i < n && h[i] < need) i++;
  if (i + w > n) break;            // not enough students left for a full row
  rows++;
  need = h[i + w - 1] + g;         // tallest in this row, plus the gap
  i += w;
}
console.log(rows);
