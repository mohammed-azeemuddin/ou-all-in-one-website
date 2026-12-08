const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');
const chars = s.split('');   // JavaScript strings cannot be changed, so use an array

// Each time a hyphen is found, slide everything before it one place right
// and put the hyphen at the very front.
for (let i = 0; i < chars.length; i++) {
  if (chars[i] === '-') {
    for (let j = i; j > 0; j--) chars[j] = chars[j - 1];
    chars[0] = '-';
  }
}
console.log(chars.join(''));
