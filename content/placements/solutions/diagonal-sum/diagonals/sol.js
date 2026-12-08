const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const m = [];
for (let i = 0; i < n; i++) m.push(input.slice(1 + i * n, 1 + (i + 1) * n));

let total = 0;
for (let i = 0; i < n; i++)
  total += m[i][i] + m[i][n - 1 - i];    // the two diagonal cells of row i
if (n % 2 === 1) total -= m[(n - 1) / 2][(n - 1) / 2];   // the centre was added twice
console.log(total);
