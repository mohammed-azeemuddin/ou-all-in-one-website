const [x, y] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const lo = Math.floor(x / y) * y;     // rounds down, also for negative x
const hi = lo + y;
console.log(hi - x <= x - lo ? hi : lo);   // a tie goes to the larger one
