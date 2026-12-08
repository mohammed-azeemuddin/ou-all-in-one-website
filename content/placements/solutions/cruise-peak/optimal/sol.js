const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const h = data[0];

let onBoard = 0, peak = 0;      // the ship starts empty
for (let hour = 0; hour < h; hour++) {
  onBoard += data[1 + hour] - data[1 + h + hour];   // boarders minus leavers this hour
  peak = Math.max(peak, onBoard);
}
console.log(peak);
