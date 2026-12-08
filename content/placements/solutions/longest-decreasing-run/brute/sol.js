const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

let best = 1;
for (let i = 0; i < n; i++) {                    // start a run at i
  let j = i;
  while (j + 1 < n && a[j + 1] < a[j]) j++;      // extend while it keeps dropping
  best = Math.max(best, j - i + 1);
}
console.log(best);
