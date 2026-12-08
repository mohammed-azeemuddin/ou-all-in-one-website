const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const h = data[0];
const board = data.slice(1, 1 + h);
const leave = data.slice(1 + h, 1 + 2 * h);

let peak = 0;
for (let hour = 0; hour < h; hour++) {
  // Guests after this hour = all boarders so far - all leavers so far.
  let onBoard = 0;
  for (let k = 0; k <= hour; k++) onBoard += board[k] - leave[k];
  peak = Math.max(peak, onBoard);
}
console.log(peak);
