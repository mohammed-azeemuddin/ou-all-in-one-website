const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim();

let answer = '-1';
// For each character from the left, count how often it appears in the whole string.
for (let i = 0; i < s.length && answer === '-1'; i++) {
  let times = 0;
  for (let j = 0; j < s.length; j++)
    if (s[j] === s[i]) times++;
  if (times === 1) answer = s[i];
}
console.log(answer);
