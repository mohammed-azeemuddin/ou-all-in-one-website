const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);
const a = data.slice(1, 1 + n);
const k = Number(data[1 + n]);

for (let step = 0; step < k; step++) {
  // One right shift: remember the last element, move the rest one step right, put it in front.
  const last = a[n - 1];
  for (let i = n - 1; i > 0; i--) a[i] = a[i - 1];
  a[0] = last;
}
console.log(a.join(' '));
