const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);

function enough(t) {
  // In t days a segment can drop by anything from 0 to 2^t - 1 (2 ** t, since t can pass 31).
  const cap = 2 ** t - 1;
  let cur = h[0]; // keep the first segment as it is
  for (let i = 1; i < n; i++) {
    const nw = Math.min(h[i], cur - 1); // as high as possible, but below the previous one
    if (h[i] - nw > cap) return false;
    cur = nw;
  }
  return true;
}

let days = 0;
while (!enough(days)) days++;
console.log(days);
