const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const rating = [], topic = [];
for (let i = 0; i < n; i++) {
  rating.push(Number(input[1 + 2 * i]));
  topic.push(Number(input[2 + 2 * i]));
}
const k = Number(input[1 + 2 * n]), q = Number(input[2 + 2 * n]);

// Try every group of speakers. chosen[] counts up like a binary odometer.
const chosen = new Array(n).fill(false);
let best = 0;
while (true) {
  let count = 0, total = 0, ok = true;
  const used = new Map();          // topic -> speakers chosen with it
  for (let i = 0; i < n; i++) {
    if (chosen[i]) {
      count++;
      total += rating[i];
      const c = (used.get(topic[i]) || 0) + 1;
      used.set(topic[i], c);
      if (c > q) ok = false;
    }
  }
  if (ok && count <= k) best = Math.max(best, total);
  // Move to the next group.
  let i = n - 1;
  while (i >= 0 && chosen[i]) chosen[i--] = false;
  if (i < 0) break;                // tried every group
  chosen[i] = true;
}
console.log(best);
