const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n).sort((x, y) => x - y);   // numeric sort

let total = 0;
for (let i = 0; i < n; i += 2) total += a[i];   // pairs (a[0], a[1]), (a[2], a[3]), ...: take the smaller
console.log(total);
