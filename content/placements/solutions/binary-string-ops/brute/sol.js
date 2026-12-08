let s = require('fs').readFileSync(0, 'utf8').trim();

function apply(x, op, y) {
  if (op === 'A') return x & y;   // AND
  if (op === 'B') return x | y;   // OR
  return x ^ y;                   // C = XOR
}

// Replace the first "bit operator bit" with its result until one bit is left.
while (s.length > 1) {
  const value = apply(Number(s[0]), s[1], Number(s[2]));
  s = String(value) + s.slice(3);   // builds a new, slightly shorter string each time
}
console.log(s);
