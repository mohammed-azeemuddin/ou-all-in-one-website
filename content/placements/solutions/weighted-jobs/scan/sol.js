const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const jobs = [];   // [end, start, profit], sorted by end
for (let i = 0; i < n; i++) jobs.push([data[2 + 3 * i], data[1 + 3 * i], data[3 + 3 * i]]);
jobs.sort((a, b) => a[0] - b[0]);

// best[i] = largest profit using only the first i jobs.
const best = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  const [, start, profit] = jobs[i - 1];
  let j = i - 1;
  while (j > 0 && jobs[j - 1][0] > start) j--;        // walk back past jobs that end after this one starts
  best[i] = Math.max(best[i - 1], profit + best[j]);  // skip it, or take it after the first j jobs
}
console.log(best[n]);
