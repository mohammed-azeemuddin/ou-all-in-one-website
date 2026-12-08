const s = require('fs').readFileSync(0, 'utf8').trim();

const done = [];          // characters already counted, in order of first appearance
const parts = [];
for (const ch of s) {
  if (done.includes(ch)) continue;    // already counted
  done.push(ch);
  let count = 0;
  for (const other of s)              // scan the whole word again to count ch
    if (other === ch) count++;
  parts.push(ch + count);
}
console.log(parts.join(' '));
