const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');

const longEnough = s.length >= 8;

let hasUpper = false;
for (const c of s) if (c >= 'A' && c <= 'Z') hasUpper = true;

let hasDigit = false;
for (const c of s) if (c >= '0' && c <= '9') hasDigit = true;

let noBad = true;
for (const c of s) if (c === ' ' || c === '/') noBad = false;

const startsOk = s.length > 0 && !(s[0] >= '0' && s[0] <= '9');

const ok = longEnough && hasUpper && hasDigit && noBad && startsOk;
console.log(ok ? 'Valid' : 'Invalid');
