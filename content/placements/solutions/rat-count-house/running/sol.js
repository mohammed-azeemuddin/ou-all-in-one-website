const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [r, u, n] = input;
const food = input.slice(3, 3 + n);
const need = r * u;

let answer = 0;                          // stays 0 if all houses are not enough
let total = 0;
for (let i = 0; i < n; i++) {
  total += food[i];                      // running total of houses 1..i+1
  if (total >= need) { answer = i + 1; break; }
}
console.log(answer);
