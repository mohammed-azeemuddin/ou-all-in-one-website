const t = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(x => x).map(Number);
const n = t[0], k = t[1];
const b = t.slice(2, 2 + n);
const chosen = new Array(n).fill(false);
let best = Infinity;

// Decide frame i onwards; left = keyframes still to pick.
function go(i, left) {
  if (left > n - i) return;              // not enough frames remain
  if (i === n) {
    let total = 0, key = 0;              // key = the most recent keyframe
    for (let x = 0; x < n; x++) {
      if (chosen[x]) key = x;
      else total += Math.abs(b[x] - b[key]);
    }
    best = Math.min(best, total);
    return;
  }
  if (left > 0) {
    chosen[i] = true;                    // make frame i a keyframe
    go(i + 1, left - 1);
    chosen[i] = false;
  }
  // or leave it as an ordinary frame
  if (left <= n - i - 1) go(i + 1, left);
}

chosen[0] = true;                        // frame 0 is always a keyframe
go(1, k - 1);
console.log(String(best));
