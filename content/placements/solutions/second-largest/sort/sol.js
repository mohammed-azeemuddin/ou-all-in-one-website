const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

// Drop the repeats, then sort numbers from smallest to largest.
const values = [...new Set(a)].sort((x, y) => x - y);
// The second largest distinct value sits just before the last one.
console.log(values.length >= 2 ? values[values.length - 2] : -1);
