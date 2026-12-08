const [V, W] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

// If every vehicle had 2 wheels there would be 2V wheels.
// Each four-wheeler adds 2 more, so four = (W - 2V) / 2.
if (W % 2 === 1 || W < 2 * V || W > 4 * V) {
  console.log('INVALID');                    // odd wheels, too few, or too many
} else {
  const four = (W - 2 * V) / 2;
  console.log((V - four) + ' ' + four);
}
