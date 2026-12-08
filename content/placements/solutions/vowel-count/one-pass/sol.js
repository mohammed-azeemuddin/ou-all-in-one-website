const s = require('fs').readFileSync(0, 'utf8').split('\n')[0];

const vowels = new Set('aeiou');
let count = 0;
for (const ch of s)
  if (vowels.has(ch.toLowerCase())) count++;   // is this character a vowel?
console.log(count);
