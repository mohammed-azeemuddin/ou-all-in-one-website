const lines = require('fs').readFileSync(0, 'utf8').split('\n').map((l) => l.replace(/\r$/, ''));
const k = Number(lines[0]);
const message = lines[1] || '';
let out = '';

for (let ch of message) {
  // Move the character forward one place at a time, K times.
  if (/[a-zA-Z0-9]/.test(ch)) {
    for (let step = 0; step < k; step++) {
      if (ch === 'z') ch = 'a';
      else if (ch === 'Z') ch = 'A';
      else if (ch === '9') ch = '0';
      else ch = String.fromCharCode(ch.charCodeAt(0) + 1);
    }
  }
  out += ch;
}
console.log(out);
