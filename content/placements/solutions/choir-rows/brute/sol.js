const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, w, g] = input;
const h = input.slice(3, 3 + n).sort((x, y) => x - y);

// Try every group of students. chosen[] counts up like a binary odometer.
const chosen = new Array(n).fill(false);
let best = 0;
while (true) {
  const group = [];                              // already sorted
  for (let i = 0; i < n; i++) if (chosen[i]) group.push(h[i]);
  const m = group.length;
  if (m > 0 && m % w === 0) {
    // The rows must be the sorted group cut into pieces of w.
    let ok = true;
    for (let start = w; start < m; start += w)
      if (group[start] < group[start - 1] + g) { ok = false; break; }
    if (ok) best = Math.max(best, m / w);
  }
  // Move to the next group.
  let i = n - 1;
  while (i >= 0 && chosen[i]) chosen[i--] = false;
  if (i < 0) break;                              // tried every group
  chosen[i] = true;
}
console.log(best);
