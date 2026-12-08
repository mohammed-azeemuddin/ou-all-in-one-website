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

function solve() {
  // Bases with b * b <= m: m has 3 or more digits, so check them one by one.
  for (let b = 2; b * b <= m; b++) if (allSame(m, b)) return b;

  // Two equal digits d d: m = d * (b + 1) with d < b, so b = m / d - 1 for a divisor d.
  let answer = m + 1; // one digit in base m + 1 if nothing else works
  for (let d = 1; d * d <= m; d++) {
    if (m % d === 0) {
      const base = m / d - 1;
      if (base > d && base * base > m) answer = Math.min(answer, base);
    }
  }
  return answer;
}
console.log(solve());
