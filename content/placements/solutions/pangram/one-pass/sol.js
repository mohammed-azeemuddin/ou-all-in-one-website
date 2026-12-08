const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].toLowerCase();
const ticked = new Array(26).fill(false);   // one box per letter
let count = 0;                              // how many boxes are ticked

for (const ch of s) {
  if (ch >= 'a' && ch <= 'z') {
    const box = ch.charCodeAt(0) - 97;
    if (!ticked[box]) { ticked[box] = true; count++; }
  }
}
console.log(count === 26 ? 'YES' : 'NO');
