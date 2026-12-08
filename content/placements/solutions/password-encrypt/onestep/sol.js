const lines = require('fs').readFileSync(0, 'utf8').split('\n');
const s = lines[0].trim();
const n = Number(lines[1].trim());

const isDigit = c => c >= '0' && c <= '9';
const isUpper = c => c >= 'A' && c <= 'Z';
const isLower = c => c >= 'a' && c <= 'z';

function valid(s) {
  let digit = false, upper = false, lower = false, special = false;
  for (const c of s) {
    if (isDigit(c)) digit = true;
    else if (isUpper(c)) upper = true;
    else if (isLower(c)) lower = true;
    else special = true;              // not a letter or digit
  }
  return s.length >= 8 && digit && upper && lower && special;
}

// move one place forward, wrapping around
function nextChar(c) {
  if (c === 'Z') return 'A';
  if (c === 'z') return 'a';
  if (c === '9') return '0';
  return String.fromCharCode(c.charCodeAt(0) + 1);
}

if (!valid(s)) {
  console.log('Error!');
} else {
  let out = '';
  for (let c of s) {
    if (isDigit(c) || isUpper(c) || isLower(c))
      for (let k = 0; k < n; k++) c = nextChar(c);   // N single steps
    out += c;
  }
  console.log(out);
}
