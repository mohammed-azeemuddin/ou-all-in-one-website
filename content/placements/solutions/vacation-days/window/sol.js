const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [n, m, k] = data;

if (k >= m) {
  console.log(n); // cancel everything
} else {
  // Sort the days and add walls at day 0 and day n + 1.
  const p = [0, ...data.slice(3, 3 + m).sort((x, y) => x - y), n + 1];
  let best = 0;
  for (let i = 0; i + k + 1 < p.length; i++)
    // Cancel the k appointments between p[i] and p[i + k + 1].
    best = Math.max(best, p[i + k + 1] - p[i] - 1);
  console.log(best);
}
