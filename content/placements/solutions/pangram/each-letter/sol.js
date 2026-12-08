const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].toLowerCase();
let answer = 'YES';

// Search the whole line for each letter; one missing letter is enough for NO.
for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
  if (!s.includes(letter)) { answer = 'NO'; break; }
}
console.log(answer);
