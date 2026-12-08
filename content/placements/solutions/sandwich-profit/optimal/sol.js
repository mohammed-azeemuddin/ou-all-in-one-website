const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const [b, f, x, y] = input.map(Number);

let best = 0;
const maxClub = Math.min(Math.floor(b / 3), Math.floor(f / 2));
for (let c = 0; c <= maxClub; c++) {                                          // c club sandwiches
  const p = Math.min(Math.floor((b - 3 * c) / 2), f - 2 * c);                 // as many plain ones as the rest allows
  best = Math.max(best, p * x + c * y);   // at most about 10^12, safe for a JavaScript number
}
console.log(best);
