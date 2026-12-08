const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

const evens = a.filter(x => x % 2 === 0);   // first pass: even numbers in order
const odds = a.filter(x => x % 2 !== 0);    // second pass: odd numbers in order
console.log(evens.concat(odds).join(' '));
