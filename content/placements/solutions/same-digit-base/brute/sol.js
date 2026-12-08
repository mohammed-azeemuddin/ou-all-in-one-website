// M is at most 10^12, which a JavaScript number holds exactly.
const m = Number(require('fs').readFileSync(0, 'utf8').trim());

// Write x in base b and check that every digit equals the last one.
function allSame(x, b) {
  const last = x % b;
  while (x > 0) {
    if (x % b !== last) return false;
    x = Math.floor(x / b);
  }
  return true;
}

// Try bases in order; base m + 1 always works (m is one digit there).
let b = 2;
while (!allSame(m, b)) b++;
console.log(b);
