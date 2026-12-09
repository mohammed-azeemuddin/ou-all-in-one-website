const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(s => s.length).map(Number);
const n = data[0], m = data[1], h = data[2], c = data[3];
const pay = data.slice(4, 4 + n);
const fare = data.slice(4 + n, 4 + 2 * n);

// buyDay = -1 means never buy. Returns the final money, or -1 if it ever goes below 0.
function simulate(buyDay) {
  let money = m;
  for (let i = 0; i < n; i++) {
    let f = fare[i];
    if (i === buyDay) money -= c;
    if (buyDay !== -1 && i >= buyDay) f = Math.floor((f + 1) / 2);
    money += pay[i] - h - f;
    if (money < 0) return -1;
  }
  return money;
}

let best = -1;
for (let buy = -1; buy < n; buy++) best = Math.max(best, simulate(buy));
console.log(String(best));
