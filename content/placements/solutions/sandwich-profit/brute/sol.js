const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [b, f, x, y] = input.map(Number);

let best = 0;
const maxClub = Math.min(Math.floor(b / 3), Math.floor(f / 2));
for (let c = 0; c <= maxClub; c++) {                           // c club sandwiches
  for (let p = 0; 2 * p + 3 * c <= b && p + 2 * c <= f; p++) { // every number of plain ones that fits
    best = Math.max(best, p * x + c * y);
  }
}
console.log(best);
