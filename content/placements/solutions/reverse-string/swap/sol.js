const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].replace(/\r$/, '');
const chars = s.split('');          // JavaScript strings cannot be changed, so use an array

// swap the two ends and move both pointers towards the middle
let left = 0, right = chars.length - 1;
while (left < right) {
  const t = chars[left];
  chars[left] = chars[right];
  chars[right] = t;
  left++;
  right--;
}
console.log(chars.join(''));
