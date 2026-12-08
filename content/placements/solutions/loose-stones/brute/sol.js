const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]), s = input[1];
const x = Number(input[2]), y = Number(input[3]);

// cheapest way to get from pos to the far bank, trying both jumps every time
function minCost(pos) {
  if (pos === n + 1) return 0;
  let best = Infinity;
  for (let step = 1; step <= 2; step++) {
    const price = step === 1 ? x : y;
    let land = pos + step;
    if (land > n + 1) continue;                    // cannot jump past the far bank
    if (land <= n && s[land - 1] === '1') land--;  // loose stone: slip back one place
    if (land <= pos) continue;                     // went nowhere
    best = Math.min(best, price + minCost(land));
  }
  return best;
}

console.log(minCost(0));
