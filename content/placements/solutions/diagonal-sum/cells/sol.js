const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const m = [];
for (let i = 0; i < n; i++) m.push(input.slice(1 + i * n, 1 + (i + 1) * n));

let total = 0;
for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++)
    if (i === j || i + j === n - 1)      // on either diagonal (the centre is added once)
      total += m[i][j];
console.log(total);
