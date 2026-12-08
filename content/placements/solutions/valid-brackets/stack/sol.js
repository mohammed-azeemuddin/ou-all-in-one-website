const s = require('fs').readFileSync(0, 'utf8').trim();
const match = { ')': '(', ']': '[', '}': '{' };   // closing bracket -> its opening bracket
const stack = [];
let ok = true;

for (const ch of s) {
  if (ch === '(' || ch === '[' || ch === '{') {
    stack.push(ch);
  } else if (stack.length === 0 || stack.pop() !== match[ch]) {
    ok = false;                                  // nothing to close, or the wrong type
    break;
  }
}
// Every opening bracket must have been closed.
console.log(ok && stack.length === 0 ? 'YES' : 'NO');
