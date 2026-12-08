const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);
const rating = [], topic = [];
for (let i = 0; i < n; i++) {
  rating.push(Number(input[1 + 2 * i]));
  topic.push(Number(input[2 + 2 * i]));
}
const k = Number(input[1 + 2 * n]), q = Number(input[2 + 2 * n]);

const taken = new Array(n).fill(false);
const used = new Map();          // topic -> speakers chosen with it
let total = 0;
for (let round = 0; round < k; round++) {
  // Scan everyone for the best speaker whose topic still has room.
  let pick = -1;
  for (let i = 0; i < n; i++)
    if (!taken[i] && (used.get(topic[i]) || 0) < q && (pick === -1 || rating[i] > rating[pick]))
      pick = i;
  if (pick === -1) break;        // nobody left who is allowed
  taken[pick] = true;
  used.set(topic[pick], (used.get(topic[pick]) || 0) + 1);
  total += rating[pick];
}
console.log(total);
