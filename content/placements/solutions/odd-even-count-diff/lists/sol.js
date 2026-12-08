const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

const odds = [], evens = [];
for (const x of a) {
  if (x % 2 !== 0) odds.push(x);    // odd number
  else evens.push(x);               // even number
}
console.log(odds.length - evens.length);
