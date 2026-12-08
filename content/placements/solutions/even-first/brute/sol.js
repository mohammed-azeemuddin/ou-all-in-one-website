const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

let w = 0;                      // a[0 .. w-1] are the even numbers placed so far
for (let i = 0; i < n; i++) {
  if (a[i] % 2 === 0) {
    const x = a[i];
    for (let k = i; k > w; k--) a[k] = a[k - 1];   // shift the odd block right
    a[w++] = x;                 // the even number takes the freed place
  }
}
console.log(a.join(' '));
