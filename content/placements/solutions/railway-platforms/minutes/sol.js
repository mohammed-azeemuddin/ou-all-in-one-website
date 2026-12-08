const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);

// "HH:MM" -> minutes since midnight
const minutes = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

// change[t]: how the number of trains present changes at minute t.
const change = new Array(1441).fill(0);
for (let i = 0; i < n; i++) {
  change[minutes(data[1 + 2 * i])]++;       // arrives at minute a
  change[minutes(data[2 + 2 * i]) + 1]--;   // gone from the minute after it leaves
}

let present = 0, best = 0;
for (let t = 0; t < 1440; t++) {
  present += change[t];
  best = Math.max(best, present);
}
console.log(best);
