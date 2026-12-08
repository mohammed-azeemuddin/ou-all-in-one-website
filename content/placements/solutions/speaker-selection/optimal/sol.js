const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const speakers = [];               // [rating, topic]
for (let i = 0; i < n; i++) speakers.push([Number(input[1 + 2 * i]), Number(input[2 + 2 * i])]);
const k = Number(input[1 + 2 * n]), q = Number(input[2 + 2 * n]);

// Best ratings first.
speakers.sort((a, b) => b[0] - a[0]);

const used = new Map();            // topic -> how many speakers already chosen with it
let total = 0;                     // at most 10^5 x 10^9 = 10^14, safe for a JS number
let chosen = 0;
for (const [rating, topic] of speakers) {
  if (chosen === k) break;                 // no seats left
  const count = used.get(topic) || 0;
  if (count < q) {                         // this topic still has room
    used.set(topic, count + 1);
    total += rating;
    chosen++;
  }
}
console.log(total);
