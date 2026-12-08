const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const total = n * (n + 1) / 2;  // 1 + 2 + ... + N (exact in a JS number up to 2^53)
let have = 0;
for (let i = 1; i < n; i++) have += data[i];
console.log(total - have);
