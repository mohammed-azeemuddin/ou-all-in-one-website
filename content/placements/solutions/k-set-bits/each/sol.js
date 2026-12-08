const [n, k] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let count = 0;
for (let x = 0; x < n; x++) {
  let ones = 0;
  for (let y = x; y > 0; y >>= 1) ones += y & 1;   // add the last bit, then drop it
  if (ones === k) count++;
}
console.log(count);
