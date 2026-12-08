const s = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/)[0];

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// How many times each letter appears.
const count = new Array(26).fill(0);
for (const ch of s) count[ch.charCodeAt(0) - 97]++;

// The answer is the GCD of all the counts (gcd(g, 0) = g, so missing letters change nothing).
let g = 0;
for (const c of count) g = gcd(g, c);
console.log(g);
