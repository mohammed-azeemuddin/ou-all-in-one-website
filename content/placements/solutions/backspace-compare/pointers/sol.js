const lines = require('fs').readFileSync(0, 'utf8').split('\n').map((l) => l.trim());
const a = lines[0], b = lines[1];

// Move i left to the next letter that is not deleted by a later #; -1 if none.
function prevKept(s, i) {
  let skip = 0;
  while (i >= 0) {
    if (s[i] === '#') skip++;
    else if (skip > 0) skip--;
    else return i;
    i--;
  }
  return -1;
}

let i = a.length - 1, j = b.length - 1;
let same = true;
while (true) {
  i = prevKept(a, i);
  j = prevKept(b, j);
  if (i < 0 || j < 0) { same = i < 0 && j < 0; break; }   // both texts must run out together
  if (a[i] !== b[j]) { same = false; break; }
  i--; j--;
}
console.log(same ? 'YES' : 'NO');
