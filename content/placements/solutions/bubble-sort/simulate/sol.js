const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
let swaps = 0;
for (let i = 0; i < n - 1; i++) {
  let swapped = false;
  for (let j = 0; j < n - 1 - i; j++) {   // the last i numbers are already in place
    if (a[j] > a[j + 1]) {
      [a[j], a[j + 1]] = [a[j + 1], a[j]];
      swaps++;
      swapped = true;
    }
  }
  if (!swapped) break;                    // no swap in a whole pass: already sorted
}
console.log(a.join(' '));
console.log(swaps);
