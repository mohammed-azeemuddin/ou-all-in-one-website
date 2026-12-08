const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);

let first = 0, middle = 0, third = 0;
let count = 0;
for (let i = 0; i < n; i++) {
  // slide the window: drop the oldest number, take the new one
  first = middle;
  middle = third;
  third = Number(input[1 + i]);
  if (i >= 2 && first + third === middle) count++;
}
console.log(count);
