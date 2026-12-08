const lines = require('fs').readFileSync(0, 'utf8').split('\n').map((l) => l.trim());

function retype(typed) {
  let text = '';
  for (const ch of typed) {
    if (ch === '#') text = text.slice(0, -1);   // backspace: copy without the last letter
    else text = text + ch;                      // copy with the new letter at the end
  }
  return text;
}

console.log(retype(lines[0]) === retype(lines[1]) ? 'YES' : 'NO');
