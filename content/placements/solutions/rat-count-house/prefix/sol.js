const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [r, u, n] = input;
const food = input.slice(3, 3 + n);
const need = r * u;

let answer = 0;
for (let k = 1; k <= n; k++) {           // try the first k houses
  let total = 0;
  for (let i = 0; i < k; i++) total += food[i];   // add them up from scratch
  if (total >= need) { answer = k; break; }
}
console.log(answer);
