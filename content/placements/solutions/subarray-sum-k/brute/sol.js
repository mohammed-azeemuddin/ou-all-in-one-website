const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const k = input[1 + n];

let count = 0;
for (let i = 0; i < n; i++) {            // start of the subarray
  let s = 0;
  for (let j = i; j < n; j++) {          // extend the end one element at a time
    s += a[j];
    if (s === k) count++;
  }
}
console.log(count);
