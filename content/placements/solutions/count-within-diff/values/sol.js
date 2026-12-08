const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const num = input[1 + n];
const d = input[2 + n];

let count = 0;
for (let v = num - d; v <= num + d; v++)   // every value within distance D of num
  for (const x of a)                       // how many times it appears in the array
    if (x === v) count++;
console.log(count > 0 ? count : -1);
