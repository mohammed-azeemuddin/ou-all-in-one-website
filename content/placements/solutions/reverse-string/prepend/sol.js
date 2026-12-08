const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');

let result = '';
for (const ch of s) result = ch + result;   // put each character in front: a new string every time
console.log(result);
