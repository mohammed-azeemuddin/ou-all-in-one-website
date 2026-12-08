const lines = require('fs').readFileSync(0, 'utf8').split('\n').map((l) => l.trim());

function finalText(typed) {
  const stack = [];
  for (const ch of typed) {
    if (ch === '#') {
      if (stack.length) stack.pop();   // backspace removes the last letter, if any
    } else {
      stack.push(ch);
    }
  }
  return stack.join('');
}

console.log(finalText(lines[0]) === finalText(lines[1]) ? 'YES' : 'NO');
