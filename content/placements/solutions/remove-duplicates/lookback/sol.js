const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const a = input.slice(1, 1 + n);
const out = [];
for (let i = 0; i < n; i++) {
  let repeat = false;
  for (let j = 0; j < i; j++)          // is the same value somewhere before?
    if (a[j] === a[i]) { repeat = true; break; }
  if (!repeat) out.push(a[i]);         // first time we see it
}
console.log(out.join(' '));
