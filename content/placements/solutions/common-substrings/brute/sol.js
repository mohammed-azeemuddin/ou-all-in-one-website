const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const a = input[0], b = input[1];
const n = a.length, m = b.length;

let total = 0;
for (let i = 0; i < n; i++) {            // every start in A
  for (let j = 0; j < m; j++) {          // every start in B
    let length = 0;
    // grow the two pieces together while their letters match;
    // every length we reach is one more equal pair
    while (i + length < n && j + length < m && a[i + length] === b[j + length]) {
      length++;
      total++;
    }
  }
}
console.log(total);
