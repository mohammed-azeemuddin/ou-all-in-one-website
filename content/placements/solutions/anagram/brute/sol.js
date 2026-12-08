const lines = require('fs').readFileSync(0, 'utf8').split('\n');
const clean = (line) => (line || '').replace(/\r$/, '').toLowerCase().replace(/ /g, '');
const a = clean(lines[0]), b = clean(lines[1]);

// For every letter of a, find one matching letter in b and cross it out.
const used = new Array(b.length).fill(false);
let ok = a.length === b.length;
for (let i = 0; ok && i < a.length; i++) {
  let found = false;
  for (let j = 0; j < b.length; j++) {
    if (!used[j] && b[j] === a[i]) { used[j] = true; found = true; break; }
  }
  if (!found) ok = false;
}
console.log(ok ? 'YES' : 'NO');
