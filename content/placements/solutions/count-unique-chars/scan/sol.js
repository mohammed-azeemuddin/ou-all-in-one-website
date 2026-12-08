const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');

let answer = 0;
for (let i = 0; i < s.length; i++) {
  // count how many times s[i] appears, scanning the whole string
  let count = 0;
  for (let j = 0; j < s.length; j++) {
    if (s[j] === s[i]) {
      count++;
      if (count > 1) break;         // a second copy: s[i] is repeated, stop early
    }
  }
  if (count === 1) answer++;
}
console.log(answer);
