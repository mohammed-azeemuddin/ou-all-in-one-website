const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');
let hasUpper = false, hasDigit = false, hasBad = false;

// One pass: set a flag for each rule the character touches.
for (const c of s) {
  if (c >= 'A' && c <= 'Z') hasUpper = true;
  else if (c >= '0' && c <= '9') hasDigit = true;
  else if (c === ' ' || c === '/') hasBad = true;
}
const ok = s.length >= 8 && hasUpper && hasDigit && !hasBad && !(s[0] >= '0' && s[0] <= '9');
console.log(ok ? 'Valid' : 'Invalid');
