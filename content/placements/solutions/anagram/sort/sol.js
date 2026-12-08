const lines = require('fs').readFileSync(0, 'utf8').split('\n');
const clean = (line) => (line || '').replace(/\r$/, '').toLowerCase().replace(/ /g, '');
const a = clean(lines[0]), b = clean(lines[1]);

// Anagrams have the same letters, so sorting both gives the same string.
const sortedA = a.split('').sort().join('');
const sortedB = b.split('').sort().join('');
console.log(sortedA === sortedB ? 'YES' : 'NO');
