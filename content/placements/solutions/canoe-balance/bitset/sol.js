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
let reach = 1n;                                    // bit f is 1 if the front can weigh exactly f
for (const ws of families.values()) {
  let next = reach;                                // nobody from this family in front
  for (const w of ws) next |= reach << BigInt(w);  // one member: every weight moves up by w
  reach = next;
}
let best = total;
for (let f = 0; f <= total; f++)
  if ((reach >> BigInt(f)) & 1n) best = Math.min(best, Math.abs(total - 2 * f));
console.log(best);
