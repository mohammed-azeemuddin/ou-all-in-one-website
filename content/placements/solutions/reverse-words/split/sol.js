const words = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim().split(/\s+/);   // split on any run of spaces

console.log(words.reverse().join(' '));   // from the last word to the first
