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

// Try removing 0, 1, 2, ... villains; removing all n always works.
let s = 0;
while (!win(s)) s++;
console.log(s);
