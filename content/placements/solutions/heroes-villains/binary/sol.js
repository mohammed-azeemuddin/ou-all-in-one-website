const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, m, H] = data;
const v = data.slice(3, 3 + n);

// Remove the first s villains, then play out the fight.
function win(s) {
  let heroes = m, h = H, i = s;
  while (i < n) {
    if (heroes === 0) return false;
    if (h > v[i]) { h -= v[i]; i++; }                 // villain falls
    else if (h === v[i]) { heroes--; h = H; i++; }    // both are out
    else { heroes--; h = H; }                         // hero is out, villain stays
  }
  return true;
}

// Removing more never hurts, so binary-search the first s that wins.
let lo = 0, hi = n;                   // win(n) is always true
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (win(mid)) hi = mid;             // mid works: the answer is mid or smaller
  else lo = mid + 1;                  // mid fails: the answer is bigger
}
console.log(lo);
