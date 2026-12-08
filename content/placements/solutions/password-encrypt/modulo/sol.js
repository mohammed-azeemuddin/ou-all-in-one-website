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

// place in the alphabet (or digits), plus n, wrapped with the remainder
function shift(c, first, size) {
  const base = first.charCodeAt(0);
  return String.fromCharCode((c.charCodeAt(0) - base + n) % size + base);
}

if (!valid(s)) {
  console.log('Error!');
} else {
  let out = '';
  for (const c of s) {
    if (isUpper(c)) out += shift(c, 'A', 26);
    else if (isLower(c)) out += shift(c, 'a', 26);
    else if (isDigit(c)) out += shift(c, '0', 10);
    else out += c;
  }
  console.log(out);
}
