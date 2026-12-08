const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];

let diff = 0;                        // odd count minus even count so far
for (let i = 1; i <= n; i++) {
  if (input[i] % 2 !== 0) diff++;    // odd
  else diff--;                       // even
}
console.log(diff);
