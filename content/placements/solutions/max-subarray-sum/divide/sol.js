const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

// Largest subarray sum inside a[lo..hi].
function bestIn(lo, hi) {
  if (lo === hi) return a[lo];
  const mid = Math.floor((lo + hi) / 2);
  // Best sum that ends exactly at mid (grow to the left).
  let total = 0, leftBest = a[mid];
  for (let i = mid; i >= lo; i--) { total += a[i]; if (total > leftBest) leftBest = total; }
  // Best sum that starts exactly at mid + 1 (grow to the right).
  total = 0;
  let rightBest = a[mid + 1];
  for (let i = mid + 1; i <= hi; i++) { total += a[i]; if (total > rightBest) rightBest = total; }
  const crossing = leftBest + rightBest;
  return Math.max(bestIn(lo, mid), bestIn(mid + 1, hi), crossing);
}

console.log(bestIn(0, n - 1));
