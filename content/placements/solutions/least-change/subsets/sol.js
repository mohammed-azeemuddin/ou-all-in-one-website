const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0], c = data[1];
const rem = data.slice(2, 2 + n).map((p) => p % 5).filter((r) => r !== 0);   // stalls a ₹5 note can't pay exactly
const m = rem.length;

let best = -1;
// Try every set of stalls to pay with notes only: notes[i] = 1 means stall i gets change.
// The sets are counted like a binary number, from 00...0 up to 11...1.
const notes = new Array(m).fill(0);
while (true) {
  let change = 0, coins = c;
  for (let i = 0; i < m; i++) {
    if (notes[i]) {
      change += 5 - rem[i];      // notes only: 5 - r coins come back
      coins += 5 - rem[i];
    } else {
      coins -= rem[i];           // pay r coins, no change
    }
  }
  // Collect all the change first, then spend: the plan works if coins never go negative.
  if (coins >= 0 && (best < 0 || change < best)) best = change;
  let i = 0;                     // next set: add 1 to the binary number
  while (i < m && notes[i] === 1) notes[i++] = 0;
  if (i === m) break;            // every set has been tried
  notes[i] = 1;
}
console.log(best);
