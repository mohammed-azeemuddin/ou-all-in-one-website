const lines = require('fs').readFileSync(0, 'utf8').split('\n').map((l) => l.replace(/\r$/, ''));
const k = Number(lines[0]);
const message = lines[1] || '';
const letterShift = k % 26, digitShift = k % 10;   // a full cycle changes nothing
let out = '';

for (const ch of message) {
  const c = ch.charCodeAt(0);
  if (ch >= 'a' && ch <= 'z') out += String.fromCharCode((c - 97 + letterShift) % 26 + 97);
  else if (ch >= 'A' && ch <= 'Z') out += String.fromCharCode((c - 65 + letterShift) % 26 + 65);
  else if (ch >= '0' && ch <= '9') out += String((c - 48 + digitShift) % 10);
  else out += ch;                                  // other characters stay the same
}
console.log(out);
