const s = require('fs').readFileSync(0, 'utf8').split('\n')[0];

let total = 0;
for (const v of 'aeiouAEIOU')        // one full scan of the line for each vowel
  for (const ch of s)
    if (ch === v) total++;
console.log(total);
