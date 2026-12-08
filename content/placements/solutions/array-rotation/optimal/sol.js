const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);
const a = data.slice(1, 1 + n);
const k = Number(data[1 + n]) % n;   // N shifts bring the array back, so only K mod N matter

// Each element at index i lands at index (i + k) mod n.
const result = new Array(n);
for (let i = 0; i < n; i++) result[(i + k) % n] = a[i];
console.log(result.join(' '));
