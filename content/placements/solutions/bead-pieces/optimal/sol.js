const t = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(x => x).map(Number);
const [n, a, b, p] = t;
const c = t.slice(4, 4 + n);
const INF = 1e18;

const mask = new Array(n + 1).fill(0);
for (let i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

const dp = new Array(n + 1).fill(INF);
dp[0] = 0;
// A deque as an array plus a head pointer: q.a = items, q.h = index of the front.
const newQ = () => ({ a: [], h: 0 });
const anyq = newQ();            // window indices, dp increasing: front = cheapest
const byMask = new Map();       // mask -> deque of window indices with that mask
function push(q, i) {
  while (q.a.length > q.h && dp[q.a[q.a.length - 1]] >= dp[i]) q.a.pop();
  q.a.push(i);
}
function expire(q, lowest) {
  while (q.h < q.a.length && q.a[q.h] < lowest) q.h++;
}
for (let j = a; j <= n; j++) {
  const i = j - a;              // index i just entered the window [j - b, j - a]
  if (dp[i] < INF) {
    push(anyq, i);
    if (!byMask.has(mask[i])) byMask.set(mask[i], newQ());
    push(byMask.get(mask[i]), i);
  }
  expire(anyq, j - b);          // left the window
  let best = INF;
  if (anyq.h < anyq.a.length) best = dp[anyq.a[anyq.h]] + p;   // any piece costs at most P
  const q = byMask.get(mask[j]);
  if (q) {
    expire(q, j - b);
    if (q.h < q.a.length) best = Math.min(best, dp[q.a[q.h]] + 1);   // equal masks: balanced
  }
  dp[j] = best;
}
console.log(String(dp[n] < INF ? dp[n] : -1));
