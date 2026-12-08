const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const count = [0, 0, 0];
for (const x of a) count[x]++;        // pass 1: count each value
let k = 0;
for (let v = 0; v < 3; v++)           // pass 2: write them back in order
  for (let c = 0; c < count[v]; c++) a[k++] = v;
console.log(a.join(' '));
