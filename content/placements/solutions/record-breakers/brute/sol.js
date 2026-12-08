const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

let count = 0;
for (let i = 0; i < n; i++) {
  // A record must beat every value before it (the first value always counts).
  let record = true;
  for (let j = 0; j < i; j++) {
    if (a[j] >= a[i]) { record = false; break; }
  }
  if (record) count++;
}
console.log(count);
