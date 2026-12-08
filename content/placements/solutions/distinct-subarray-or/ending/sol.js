const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
let cur = new Set();                  // ORs of the subarrays that end at the current element
const values = new Set();
for (let i = 1; i <= n; i++) {
  const x = input[i];
  const next = new Set([x]);          // the subarray holding x alone
  for (const v of cur) next.add(v | x);   // extend every subarray ending one step earlier
  cur = next;
  for (const v of cur) values.add(v);
}
console.log(values.size);
