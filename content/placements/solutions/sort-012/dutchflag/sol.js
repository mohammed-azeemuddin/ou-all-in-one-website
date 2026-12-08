const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
let low = 0, mid = 0, high = n - 1;   // [0, low) = 0s, [low, mid) = 1s, (high, n) = 2s
while (mid <= high) {
  if (a[mid] === 0) {
    [a[low], a[mid]] = [a[mid], a[low]];
    low++;
    mid++;
  } else if (a[mid] === 1) {
    mid++;
  } else {
    [a[mid], a[high]] = [a[high], a[mid]];
    high--;                           // the value from high is not checked yet, so mid stays
  }
}
console.log(a.join(' '));
