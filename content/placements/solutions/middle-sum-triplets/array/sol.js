const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

let count = 0;
for (let i = 0; i + 2 < n; i++)          // the group a[i], a[i+1], a[i+2]
  if (a[i] + a[i + 2] === a[i + 1]) count++;
console.log(count);
