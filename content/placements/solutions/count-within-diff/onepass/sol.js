const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const num = input[1 + n];
const d = input[2 + n];

let count = 0;
for (const x of a)
  if (Math.abs(x - num) <= d) count++;    // within distance D of num
console.log(count > 0 ? count : -1);
