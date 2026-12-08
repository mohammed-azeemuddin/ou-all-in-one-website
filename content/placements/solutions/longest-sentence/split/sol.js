const paragraph = require('fs').readFileSync(0, 'utf8').split('\n')[0];
// Cut at every . ? or ! to get the sentences, then count the words in each.
const sentences = paragraph.split(/[.?!]/);
let best = 0;
for (const sentence of sentences) {
  const words = sentence.split(/\s+/).filter((w) => w !== '').length;
  best = Math.max(best, words);
}
console.log(best);
