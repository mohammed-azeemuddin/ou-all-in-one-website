const s = require('fs').readFileSync(0, 'utf8').trim();
let balance = 0;

for (const ch of s) {
  if (ch === '*') balance++;
  else if (ch === '#') balance--;
}
console.log(balance);
