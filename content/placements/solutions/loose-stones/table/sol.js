const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), s = input[1];
const x = Number(input[2]), y = Number(input[3]);

const f = new Array(n + 2).fill(0);              // f[pos] = cheapest way from pos to the far bank; f[n + 1] = 0
for (let pos = n; pos >= 0; pos--) {             // fill from the far bank back to the start
  let best = Infinity;
  for (let step = 1; step <= 2; step++) {
    const price = step === 1 ? x : y;
    let land = pos + step;
    if (land > n + 1) continue;                    // cannot jump past the far bank
    if (land <= n && s[land - 1] === '1') land--;  // loose stone: slip back one place
    if (land <= pos) continue;                     // went nowhere
    best = Math.min(best, price + f[land]);
  }
  f[pos] = best;
}
console.log(f[0]);
