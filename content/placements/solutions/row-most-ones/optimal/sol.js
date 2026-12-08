const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const r = data[0], c = data[1];

let best = 0, answer = -1;      // -1 stays if the grid has no 1s
let pos = 2;                    // next value to read
for (let i = 0; i < r; i++) {
  let ones = 0;                 // count this row as we go
  for (let j = 0; j < c; j++) ones += data[pos++];
  if (ones > best) {            // strictly more, so ties keep the smaller row
    best = ones;
    answer = i + 1;
  }
}
console.log(answer);
