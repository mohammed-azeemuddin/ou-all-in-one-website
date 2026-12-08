const [x, y] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
for (let d = 0; ; d++) {
  if ((x + d) % y === 0) { console.log(x + d); break; }   // the larger side first: it wins a tie
  if ((x - d) % y === 0) { console.log(x - d); break; }
}
