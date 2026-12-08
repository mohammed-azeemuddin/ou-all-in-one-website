const n = Number(require('fs').readFileSync(0, 'utf8').trim());

// Write the mixed series term by term until we reach position n.
// Squares go up to about 2.5 × 10^17, so use BigInt for them.
let nat = 0, sq = 0n, term = 0n;
for (let pos = 1; pos <= n; pos++) {
  if (pos % 2 === 1) { nat++; term = BigInt(nat); }   // odd positions: natural numbers
  else { sq++; term = sq * sq; }                      // even positions: squares
}
console.log(term.toString());
