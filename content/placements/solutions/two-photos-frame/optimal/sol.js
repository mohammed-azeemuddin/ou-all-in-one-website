const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, L] = input;
const s = input.slice(2, 2 + n);
const w = input.slice(2 + n, 2 + 2 * n);

// Number of widths that are at most limit (like bisect_right / upper_bound).
function upperBound(widths, limit) {
  let lo = 0, hi = widths.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (widths[mid] <= limit) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Sort photos by width, narrowest first.
const photos = [];                 // [width, score]
for (let i = 0; i < n; i++) photos.push([w[i], s[i]]);
photos.sort((a, b) => a[0] - b[0]);
const widths = photos.map(p => p[0]);

let best = -1;
const pre = new Array(n);          // pre[j] = best score among photos 0..j
for (let j = 0; j < n; j++) {
  const [wj, sj] = photos[j];
  // Partners are earlier photos with width at most L - wj.
  const k = Math.min(j, upperBound(widths, L - wj));
  if (k > 0) best = Math.max(best, pre[k - 1] + sj);
  pre[j] = j > 0 ? Math.max(pre[j - 1], sj) : sj;
}
console.log(best);
