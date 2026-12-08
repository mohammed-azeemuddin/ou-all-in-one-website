const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

let count = 0;
for (let i = 0; i < n; i++) {            // start of the subarray
  let s = 0;
  for (let j = i; j < n; j++) {          // extend the end one element at a time
    s += a[j];
    if (s % 2 !== 0) count++;            // -3 % 2 is -1, so test !== 0
  }
}
console.log(count);
