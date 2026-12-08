const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = data[0];
const a = data.slice(1, n);     // the N - 1 numbers that remain

// Try 1, 2, 3, ... and scan the list for each one.
for (let x = 1; x <= n; x++) {
  let found = false;
  for (const v of a) {
    if (v === x) { found = true; break; }
  }
  if (!found) {
    console.log(x);
    break;
  }
}
