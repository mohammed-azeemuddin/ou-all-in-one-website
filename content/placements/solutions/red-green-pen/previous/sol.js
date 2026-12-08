const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];

let switches = 0;
let prevOdd = input[1] % 2 !== 0;       // was the previous number written in green?
for (let i = 2; i <= n; i++) {
  const odd = input[i] % 2 !== 0;
  if (prevOdd && !odd) switches++;      // green to red
  prevOdd = odd;
}
console.log(switches);
