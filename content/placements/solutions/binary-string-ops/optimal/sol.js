const s = require('fs').readFileSync(0, 'utf8').trim();

let value = Number(s[0]);
// Operators sit at odd positions; the bit after each one is its right side.
for (let i = 1; i + 1 < s.length; i += 2) {
  const op = s[i], bit = Number(s[i + 1]);
  if (op === 'A') value &= bit;        // AND
  else if (op === 'B') value |= bit;   // OR
  else value ^= bit;                   // C = XOR
}
console.log(value);
