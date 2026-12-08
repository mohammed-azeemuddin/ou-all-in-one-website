const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];

let best = data[1];             // the first value is always a record
let count = 1;
for (let i = 2; i <= n; i++) {
  if (data[i] > best) {         // strictly bigger than everything before it
    count++;
    best = data[i];
  }
}
console.log(count);
