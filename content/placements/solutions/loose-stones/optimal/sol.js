const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), s = input[1];
const x = Number(input[2]), y = Number(input[3]);

let next1 = 0, next2 = 0;                        // answers for pos + 1 and pos + 2
for (let pos = n; pos >= 0; pos--) {             // fill from the far bank back to the start
  let best = Infinity;
  for (let step = 1; step <= 2; step++) {
    const price = step === 1 ? x : y;
    let land = pos + step;
    if (land > n + 1) continue;                    // cannot jump past the far bank
    if (land <= n && s[land - 1] === '1') land--;  // loose stone: slip back one place
    if (land <= pos) continue;                     // went nowhere
    const rest = land === pos + 1 ? next1 : next2;
    best = Math.min(best, price + rest);
  }
  next2 = next1;                                 // slide one step left
  next1 = best;
}
console.log(next1);                              // the answer for position 0
