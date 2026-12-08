const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, L] = input;
const s = input.slice(2, 2 + n);
const w = input.slice(2 + n, 2 + 2 * n);

// Try every pair of different photographs.
let best = -1;
for (let i = 0; i < n; i++)
  for (let j = i + 1; j < n; j++)
    if (w[i] + w[j] <= L)                  // both fit in the frame
      best = Math.max(best, s[i] + s[j]);
console.log(best);
