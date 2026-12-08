const data = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(data[0]);
const colours = data.slice(1, 1 + n);

let answer = 'All are even';
for (let i = 0; i < n; i++) {
  // Scan the whole list to count this colour.
  let count = 0;
  for (let j = 0; j < n; j++) {
    if (colours[j] === colours[i]) count++;
  }
  if (count % 2 === 1) {
    answer = colours[i];        // the first odd colour we meet appeared first
    break;
  }
}
console.log(answer);
