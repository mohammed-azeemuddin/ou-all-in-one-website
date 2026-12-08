const lines = require('fs').readFileSync(0, 'utf8').split('\n');
const clean = (line) => (line || '').replace(/\r$/, '').toLowerCase().replace(/ /g, '');
const a = clean(lines[0]), b = clean(lines[1]);

// Add 1 for each letter of a and take 1 away for each letter of b.
const count = new Map();
for (const ch of a) count.set(ch, (count.get(ch) || 0) + 1);
for (const ch of b) count.set(ch, (count.get(ch) || 0) - 1);

// Anagrams only if every letter ends back at 0.
let ok = true;
for (const v of count.values()) if (v !== 0) ok = false;
console.log(ok ? 'YES' : 'NO');
