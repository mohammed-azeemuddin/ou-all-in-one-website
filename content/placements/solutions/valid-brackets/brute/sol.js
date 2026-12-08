let s = require('fs').readFileSync(0, 'utf8').trim();
const pairs = new Set(['()', '[]', '{}']);

while (true) {
  // Find the first opening bracket that is directly followed by its own closing bracket.
  let found = -1;
  for (let i = 0; i + 1 < s.length; i++) {
    if (pairs.has(s[i] + s[i + 1])) { found = i; break; }
  }
  if (found === -1) break;                    // stuck: nothing more can be deleted
  s = s.slice(0, found) + s.slice(found + 2); // delete the pair and start again
}
console.log(s === '' ? 'YES' : 'NO');
