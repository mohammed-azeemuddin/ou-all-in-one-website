const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let e = data[0];
const n = data[1];
const a = data.slice(2, 2 + n).sort((x, y) => y - x);   // most draining first

function solve() {
  let count = 0;
  for (const x of a) {
    // Do each exercise twice before moving to the next one.
    for (let t = 0; t < 2; t++) {
      e -= x;
      count++;
      if (e <= 0) return count;
    }
  }
  return -1;
}
console.log(solve());
