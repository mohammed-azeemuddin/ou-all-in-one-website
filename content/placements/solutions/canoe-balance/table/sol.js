const t = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = t[0];
const families = new Map();
let total = 0;
for (let i = 0; i < n; i++) {
  const f = t[1 + 2 * i], w = t[2 + 2 * i];
  if (!families.has(f)) families.set(f, []);
  families.get(f).push(w);
  total += w;
}
let reach = new Uint8Array(total + 1);             // reach[f] = can the front weigh exactly f so far?
reach[0] = 1;
for (const ws of families.values()) {
  const next = reach.slice();                      // nobody from this family in front
  for (const w of ws)                              // or exactly one member
    for (let f = 0; f + w <= total; f++)
      if (reach[f]) next[f + w] = 1;
  reach = next;
}
let best = total;
for (let f = 0; f <= total; f++)
  if (reach[f]) best = Math.min(best, Math.abs(total - 2 * f));
console.log(best);
