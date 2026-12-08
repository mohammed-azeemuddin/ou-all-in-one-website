const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const jobs = [];   // [start, end, profit], sorted by start
for (let i = 0; i < n; i++) jobs.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
jobs.sort((a, b) => a[0] - b[0]);

// Largest profit using only jobs i, i + 1, ... (sorted by start).
function best(i) {
  if (i === n) return 0;
  let nxt = i + 1;
  while (nxt < n && jobs[nxt][0] < jobs[i][1]) nxt++;     // first job that starts at or after this one ends
  return Math.max(best(i + 1), jobs[i][2] + best(nxt));   // skip it, or take it
}

console.log(best(0));
