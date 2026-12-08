const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const values = new Set();
for (let i = 0; i < n; i++) {         // start of the subarray
  let cur = 0;
  for (let j = i; j < n; j++) {       // grow the end one step at a time
    cur |= a[j];
    values.add(cur);
  }
}
console.log(values.size);
