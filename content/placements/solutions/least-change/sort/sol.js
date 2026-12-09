const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0], c = data[1];
const rem = data.slice(2, 2 + n).map((p) => p % 5).filter((r) => r !== 0);

// Each stall paid with notes only adds 5 coins to what we can spend (5 - r back, r not spent).
const short = rem.reduce((a, r) => a + r, 0) - c;    // coins missing if every stall is paid exactly
const k = Math.max(0, Math.ceil(short / 5));          // stalls that must be paid with notes only

// Give that job to the largest remainders: they return the fewest coins (5 - r).
rem.sort((a, b) => b - a);
let change = 0;
for (let i = 0; i < k; i++) change += 5 - rem[i];
console.log(change);
