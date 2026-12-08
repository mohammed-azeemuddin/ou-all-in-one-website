const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
for (let i = 1; i < n; i++) {
  const x = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > x) {        // shift bigger values one place right
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = x;                       // drop x into the gap
}
console.log(a.join(' '));
