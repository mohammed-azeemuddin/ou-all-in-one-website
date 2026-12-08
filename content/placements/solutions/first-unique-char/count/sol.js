const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim();

// First pass: count every character.
const count = new Map();
for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);

// Second pass: the first character with count 1 is the answer.
let answer = '-1';
for (const ch of s) {
  if (count.get(ch) === 1) { answer = ch; break; }
}
console.log(answer);
