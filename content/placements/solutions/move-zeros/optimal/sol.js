const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

let w = 0;                      // next place to write a non-zero number
for (let i = 0; i < n; i++) {
  if (a[i] !== 0) a[w++] = a[i];
}
for (let i = w; i < n; i++) a[i] = 0;   // everything after them becomes 0
console.log(a.join(' '));
