const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let e = data[0];
const n = data[1];
const a = data.slice(2, 2 + n);

function solve() {
  const used = new Array(n).fill(false);
  let count = 0;
  for (let round = 0; round < n; round++) {
    // Find the most draining exercise we have not done yet.
    let best = -1;
    for (let i = 0; i < n; i++)
      if (!used[i] && (best === -1 || a[i] > a[best])) best = i;
    used[best] = true;
    // Do it up to twice, stopping as soon as we are tired.
    for (let t = 0; t < 2; t++) {
      e -= a[best];
      count++;
      if (e <= 0) return count;
    }
  }
  return -1;    // every exercise twice was not enough
}
console.log(solve());
