const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const s = input[0], m = Number(input[1]), g = Number(input[2]);
const n = s.length;
const MOD = 1000000007;

// note `last` was just recorded as note number `picked`; count every way to finish
function countFrom(last, picked) {
  if (picked === m) return 1;
  let total = 0;
  for (let p = last + 1; p < n; p++) {
    if (p - last - 1 > g) break;          // skipped too many notes
    if (s[p] !== s[last]) total = (total + countFrom(p, picked + 1)) % MOD;   // neighbours must differ
  }
  return total;
}

let answer = 0;
for (let i = 0; i < n; i++) answer = (answer + countFrom(i, 1)) % MOD;   // every note as the first one
console.log(answer);
