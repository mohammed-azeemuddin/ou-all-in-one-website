const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

let end = n - 1;                // everything after end is already finished
for (let i = n - 1; i >= 0; i--) {
  if (a[i] === 0) {
    // Carry this zero right, one swap at a time, until it reaches end.
    for (let k = i; k < end; k++) [a[k], a[k + 1]] = [a[k + 1], a[k]];
    end--;
  }
}
console.log(a.join(' '));
