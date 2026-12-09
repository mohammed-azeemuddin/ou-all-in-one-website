const t = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = t[0];
const players = [];
for (let i = 0; i < n; i++) players.push([t[1 + i], t[1 + n + i]]);
players.sort((a, b) => a[0] - b[0]);               // weakest first
const credits = players.map((p) => p[1]);

// cr = credits of the players still in, weakest first
function cheapest(cr) {
  if (cr.length === 1) return 0;
  let best = Infinity;
  for (let i = 0; i < cr.length; i++) {            // try every pair (i, j), i weaker than j
    for (let j = i + 1; j < cr.length; j++) {
      const extra = (cr[i] === 0 ? 1 : 0) + (cr[j] === 0 ? 1 : 0);   // 0 credits: buy 1
      const nxt = cr.slice();
      nxt[i] = Math.max(cr[i] - 1, 0);             // both players spend 1 credit
      nxt[j] = Math.max(cr[j] - 1, 0);
      nxt.splice(i, 1);                            // the weaker player leaves
      best = Math.min(best, extra + cheapest(nxt));
    }
  }
  return best;
}

console.log(cheapest(credits));
