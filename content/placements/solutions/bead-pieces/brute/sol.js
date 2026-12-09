const t = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(x => x).map(Number);
const [n, a, b, p] = t;
const c = t.slice(4, 4 + n);
const INF = 1e18;

// cheapest way to cut the beads from pos to the end
function cut(pos) {
  if (pos === n) return 0;
  let best = INF;
  for (let len = a; len <= b && pos + len <= n; len++) {
    const cnt = new Array(32).fill(0);
    for (let i = pos; i < pos + len; i++) cnt[c[i]]++;
    const balanced = cnt.every(v => v % 2 === 0);
    const rest = cut(pos + len);
    if (rest < INF) best = Math.min(best, rest + (balanced ? 1 : p));
  }
  return best;
}

const ans = cut(0);
console.log(String(ans < INF ? ans : -1));
