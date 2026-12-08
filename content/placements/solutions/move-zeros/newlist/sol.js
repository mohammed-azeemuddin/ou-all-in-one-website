const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

const result = a.filter(x => x !== 0);   // the non-zero numbers, in order
while (result.length < n) result.push(0); // the rest of the places are zeros
console.log(result.join(' '));
