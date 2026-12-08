const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);

// "HH:MM" -> minutes since midnight
const minutes = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

// Each event is stored as time * 2 + kind (kind 0 = arrival, 1 = departure),
// so sorting the numbers puts arrivals before departures at the same minute.
const events = [];
for (let i = 0; i < n; i++) {
  events.push(minutes(data[1 + 2 * i]) * 2);
  events.push(minutes(data[2 + 2 * i]) * 2 + 1);
}
events.sort((x, y) => x - y);

let present = 0, best = 0;
for (const e of events) {
  if (e % 2 === 0) best = Math.max(best, ++present);
  else present--;
}
console.log(best);
