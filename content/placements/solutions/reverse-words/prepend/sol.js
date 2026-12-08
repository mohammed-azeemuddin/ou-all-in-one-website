const words = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim().split(/\s+/);

let answer = '';
for (const w of words)
  answer = answer === '' ? w : w + ' ' + answer;   // put the new word in front
console.log(answer);
