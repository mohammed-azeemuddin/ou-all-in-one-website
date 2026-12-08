const s = require('fs').readFileSync(0, 'utf8').trim();

const count = new Array(26).fill(0);   // count[k] = how many times letter k ('a' + k) appears
const order = [];                      // letters in order of first appearance
for (const ch of s) {
  const k = ch.charCodeAt(0) - 97;
  if (++count[k] === 1) order.push(ch);   // first time we see this letter
}
console.log(order.map(ch => ch + count[ch.charCodeAt(0) - 97]).join(' '));
