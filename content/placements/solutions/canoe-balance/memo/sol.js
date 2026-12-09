const t = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = t[0];
const families = new Map();                        // family -> set of weights (equal ones act the same)
let total = 0;
for (let i = 0; i < n; i++) {
  const f = t[1 + 2 * i], w = t[2 + 2 * i];
  if (!families.has(f)) families.set(f, new Set());
  families.get(f).add(w);
  total += w;
}
const groups = [...families.values()].map((s) => [...s]);
const seen = Array.from({ length: groups.length + 1 }, () => new Uint8Array(total + 1));   // seen[idx][front]

let best = total;
function choose(idx, front) {
  if (seen[idx][front]) return;                    // we were here before: same future, skip it
  seen[idx][front] = 1;
  if (idx === groups.length) {
    best = Math.min(best, Math.abs(total - 2 * front));
    return;
  }
  choose(idx + 1, front);                          // nobody from this family sits in front
  for (const w of groups[idx]) choose(idx + 1, front + w);   // or exactly one member does
}

choose(0, 0);
console.log(best);
