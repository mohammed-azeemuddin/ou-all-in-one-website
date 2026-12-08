const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);

// "HH:MM" -> minutes since midnight
const minutes = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

const arr = [], dep = [];
for (let i = 0; i < n; i++) {
  arr.push(minutes(data[1 + 2 * i]));
  dep.push(minutes(data[2 + 2 * i]));
}

// The busiest moment is some train's arrival: count the trains present then.
let best = 0;
for (let i = 0; i < n; i++) {
  let present = 0;
  for (let j = 0; j < n; j++) {
    if (arr[j] <= arr[i] && arr[i] <= dep[j]) present++;
  }
  best = Math.max(best, present);
}
console.log(best);
