const [s, d] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);

let remove = -1;
for (let i = 0; i < s.length; i++) {
  if (s[i] === d) {
    remove = i;                                        // remember the last copy seen so far
    if (i + 1 < s.length && s[i + 1] > d) break;       // a bigger digit moves left: best choice
  }
}
console.log(s.slice(0, remove) + s.slice(remove + 1));
