const [V, W] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let answer = 'INVALID';
for (let four = 0; four <= V; four++) {      // try every possible number of four-wheelers
  const two = V - four;
  if (2 * two + 4 * four === W) {            // do the wheels add up?
    answer = two + ' ' + four;
    break;
  }
}
console.log(answer);
