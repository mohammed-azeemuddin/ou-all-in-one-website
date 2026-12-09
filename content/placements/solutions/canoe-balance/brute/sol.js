const t = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = t[0];
const families = new Map();                        // family -> list of weights
let total = 0;
for (let i = 0; i < n; i++) {
  const f = t[1 + 2 * i], w = t[2 + 2 * i];
  if (!families.has(f)) families.set(f, []);
  families.get(f).push(w);
  total += w;
}
const groups = [...families.values()];

let best = total;
// families before idx are decided; front = weight in the front so far
function choose(idx, front) {
  if (idx === groups.length) {
    best = Math.min(best, Math.abs(total - 2 * front));
    return;
  }
  choose(idx + 1, front);                          // nobody from this family sits in front
  for (const w of groups[idx]) choose(idx + 1, front + w);   // or exactly one member does
}

choose(0, 0);
console.log(best);
