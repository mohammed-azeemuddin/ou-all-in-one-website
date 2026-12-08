const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];

// Two neighbours pass the rule exactly when the next one has a higher highest bit.
// level[g] = longest chain so far that ends with a number of bit length g (0 for the value 0).
const level = new Array(32).fill(0);
for (let i = 1; i <= n; i++) {
  const g = 32 - Math.clz32(input[i]);   // bit length
  let here = 1;
  for (let h = 0; h < g; h++) here = Math.max(here, level[h] + 1);
  level[g] = Math.max(level[g], here);
}
console.log(Math.max(...level));
