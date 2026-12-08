const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const m = input[1 + n];
const b = input.slice(2 + n, 2 + n + m);

const out = [];
let i = 0, j = 0;                          // front of each array
while (i < n && j < m)                     // take the smaller front element
  out.push(a[i] <= b[j] ? a[i++] : b[j++]);
while (i < n) out.push(a[i++]);            // copy whatever is left
while (j < m) out.push(b[j++]);
console.log(out.join(' '));
