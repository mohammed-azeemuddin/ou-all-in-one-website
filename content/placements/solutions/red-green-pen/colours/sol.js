const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);

// G for odd numbers (green pen), R for even numbers (red pen)
const colours = a.map(x => (x % 2 !== 0 ? 'G' : 'R'));

let switches = 0;
for (let i = 1; i < n; i++)
  if (colours[i - 1] === 'G' && colours[i] === 'R') switches++;   // green to red
console.log(switches);
