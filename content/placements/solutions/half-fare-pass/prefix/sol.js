const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(s => s.length).map(Number);
const n = data[0], m = data[1], h = data[2], c = data[3];
const pay = data.slice(4, 4 + n);
const fare = data.slice(4 + n, 4 + 2 * n);

// full[i] = money after i days with no pass; half[i] = the same if every fare were halved.
const full = [m], half = [m];
for (let i = 0; i < n; i++) {
  full.push(full[i] + pay[i] - h - fare[i]);
  half.push(half[i] + pay[i] - h - Math.floor((fare[i] + 1) / 2));
}

// ok[i] = money was never negative during the first i days without the pass.
const ok = [m >= 0];
for (let i = 1; i <= n; i++) ok.push(ok[i - 1] && full[i] >= 0);

// lowest[d] = the smallest half[j] for j >= d (a suffix minimum).
const lowest = new Array(n + 2).fill(Infinity);
for (let d = n; d >= 1; d--) lowest[d] = Math.min(lowest[d + 1], half[d]);

let best = ok[n] ? full[n] : -1;  // never buying
for (let d = 1; d <= n; d++) {    // buy on day d (1-based)
  if (!ok[d - 1]) break;
  const shift = full[d - 1] - c - half[d - 1];
  if (lowest[d] + shift >= 0) best = Math.max(best, shift + half[n]);
}
console.log(String(best));
