const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, m, k] = data;
// Sort the days and add walls at day 0 and day n + 1.
const p = [0, ...data.slice(3, 3 + m).sort((x, y) => x - y), n + 1];

let best = 0;
for (let i = 0; i < p.length; i++)
  for (let j = i + 1; j < p.length; j++)
    // Everything strictly between p[i] and p[j] must be cancelled.
    if (j - i - 1 <= k) best = Math.max(best, p[j] - p[i] - 1);
console.log(best);
