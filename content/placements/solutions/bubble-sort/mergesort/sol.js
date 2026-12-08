const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const tmp = new Array(n);

// sorts a[lo..hi) and returns the number of inversions inside it
function sortCount(lo, hi) {
  if (hi - lo <= 1) return 0;
  const mid = Math.floor((lo + hi) / 2);
  let inv = sortCount(lo, mid) + sortCount(mid, hi);
  let i = lo, j = mid, k = lo;
  while (i < mid && j < hi) {
    if (a[i] <= a[j]) tmp[k++] = a[i++];
    else {
      tmp[k++] = a[j++];
      inv += mid - i;                // a[j] is smaller than every left number still waiting
    }
  }
  while (i < mid) tmp[k++] = a[i++];
  while (j < hi) tmp[k++] = a[j++];
  for (let t = lo; t < hi; t++) a[t] = tmp[t];
  return inv;
}

const swaps = sortCount(0, n);
console.log(a.join(' '));
console.log(swaps);
