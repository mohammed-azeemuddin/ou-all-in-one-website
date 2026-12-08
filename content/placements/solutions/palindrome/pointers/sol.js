const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim();

let i = 0, j = s.length - 1;     // one index at each end
let ok = true;
while (i < j) {
  if (s[i].toLowerCase() !== s[j].toLowerCase()) {
    ok = false;                  // mismatch: no need to look further
    break;
  }
  i++;
  j--;
}
console.log(ok ? 'YES' : 'NO');
