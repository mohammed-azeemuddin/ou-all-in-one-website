let s = require('fs').readFileSync(0, 'utf8').trim();

// While both kinds are present, remove one * and one # together.
while (s.includes('*') && s.includes('#')) {
  s = s.replace('*', '').replace('#', '');   // replace with a string removes only the first match
}
// Only one kind (or nothing) is left now.
console.log(s.length > 0 && s[0] === '#' ? -s.length : s.length);
