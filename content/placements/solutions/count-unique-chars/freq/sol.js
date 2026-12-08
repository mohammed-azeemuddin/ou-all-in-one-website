const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');

// one pass: how many times does each character appear?
const freq = new Map();
for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);

// the answer is the number of characters seen exactly once
let answer = 0;
for (const count of freq.values()) if (count === 1) answer++;
console.log(answer);
