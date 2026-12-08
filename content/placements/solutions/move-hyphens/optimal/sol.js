const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');

// One pass: count the hyphens and collect the other characters in order.
let hyphens = 0;
const others = [];
for (const ch of s) {
  if (ch === '-') hyphens++;
  else others.push(ch);
}
console.log('-'.repeat(hyphens) + others.join(''));
