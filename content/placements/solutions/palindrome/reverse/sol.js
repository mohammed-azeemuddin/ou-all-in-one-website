const s = require('fs').readFileSync(0, 'utf8').split('\n')[0].trim().toLowerCase();   // ignore case

const rev = s.split('').reverse().join('');   // a copy in reverse order
console.log(s === rev ? 'YES' : 'NO');
