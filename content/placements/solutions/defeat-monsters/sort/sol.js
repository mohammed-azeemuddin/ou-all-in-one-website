const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
let e = data[1];                       // stays below 2^53, so plain numbers are exact
const monsters = [];
for (let i = 0; i < n; i++) monsters.push([data[2 + i], data[2 + n + i]]);   // [power, bonus]

monsters.sort((a, b) => a[0] - b[0]);  // weakest first
let count = 0;
for (const [p, b] of monsters) {
  if (e < p) break;                    // every monster after this is at least as strong
  e += b;
  count++;
}
console.log(count);
