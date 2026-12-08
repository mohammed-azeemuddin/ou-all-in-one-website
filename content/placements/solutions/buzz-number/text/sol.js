const s = require('fs').readFileSync(0, 'utf8').trim();

const endsWith7 = s[s.length - 1] === '7';
let r = 0;
for (const ch of s) r = (r * 10 + Number(ch)) % 7;   // long division by 7, from the left
console.log(endsWith7 || r === 0 ? 'Buzz' : 'Not Buzz');
