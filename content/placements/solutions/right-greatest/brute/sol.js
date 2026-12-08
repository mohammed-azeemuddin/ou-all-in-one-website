const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

const out = [];
for (let i = 0; i < n; i++) {
  let best = -1;                          // the last element gets -1
  if (i + 1 < n) {
    best = a[i + 1];
    for (let j = i + 2; j < n; j++)       // scan every element to the right
      best = Math.max(best, a[j]);
  }
  out.push(best);
}
console.log(out.join(' '));
