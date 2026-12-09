const t = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = t[0];
const players = [];
for (let i = 0; i < n; i++) players.push([t[1 + i], t[1 + n + i]]);
players.sort((a, b) => a[0] - b[0]);               // weakest first

let used = 0;   // credits that are really spent from what players already own
let wins = 0;   // wins handed out so far
for (let i = 0; i < n; i++) {
  const c = players[i][1];
  let lossUse, spare;
  if (i < n - 1) {
    lossUse = Math.min(c, 1);                      // loses exactly one match: 1 credit
    spare = Math.max(c - 1, 0);                    // credits left for winning matches
  } else {
    lossUse = 0;                                   // the strongest never loses
    spare = c;
  }
  // the i weaker players give only i - 1 wins among themselves, so i - wins are still open
  const w = Math.min(spare, i - wins);
  wins += w;
  used += lossUse + w;
}
console.log(2 * (n - 1) - used);                   // every match uses 2 credits in total
