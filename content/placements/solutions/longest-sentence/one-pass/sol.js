const paragraph = require('fs').readFileSync(0, 'utf8').split('\n')[0];
let best = 0;
let words = 0;        // words in the current sentence
let inWord = false;   // are we in the middle of a word?

for (const ch of paragraph) {
  if (ch === '.' || ch === '?' || ch === '!') {
    best = Math.max(best, words);   // the sentence ends here
    words = 0;
    inWord = false;
  } else if (/\s/.test(ch)) {
    inWord = false;
  } else if (!inWord) {
    words++;                        // a new word starts
    inWord = true;
  }
}
best = Math.max(best, words);       // a last sentence with no full stop
console.log(best);
