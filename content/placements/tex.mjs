/** Helpers for questions that carry maths as \\( ... \\) pieces (typeset with KaTeX on the site, see src/lib/rich.jsx). */
/** Plain-text version of one TeX piece: used while KaTeX loads, by the build checks and wherever plain text is needed. */
export function texToText(t) {
  let s = String(t);
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  s = s.replace(/\^\{(-?\d)\}/g, (_, d) => (d.startsWith('-') ? `^(${d})` : SUP[d])).replace(/\^(\d)/g, (_, d) => SUP[d]).replace(/\^\{([^{}]*)\}/g, '^($1)');
  s = s.replace(/\\(?:left|right)/g, '').replace(/\\overline\{([^{}]*)\}/g, '$1').replace(/\\mathrm\{([^{}]*)\}/g, '$1');
  s = s.replace(/(\d)\\frac\{(\d+)\}\{(\d+)\}/g, '$1 $2/$3');                              // mixed number 3\frac{1}{3} -> 3 1/3
  for (let i = 0; i < 8; i++) {
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) => (/^[\w.\-−⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(a) && /^[\w.\-−⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(b) ? `${a}/${b}` : `(${a})/(${b})`));
    s = s.replace(/\\sqrt\[3\]\{([^{}]*)\}/g, '∛($1)').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  }
  s = s.replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\cdot/g, '·').replace(/\\pm/g, '±').replace(/\\approx/g, '≈')
    .replace(/\\%/g, '%').replace(/\\([{}])/g, '$1').replace(/\\(?:quad|qquad|,|;|!| )/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}
/** The same for a whole string that has $...$ pieces. */
export const richToText = (s) => String(s).replace(/\\\((.+?)\\\)/g, (_, t) => texToText(t));

export const hasTex = (s) => typeof s === 'string' && s.includes('\\(');
/** Plain text with spaces around the operators ("a + b = 7"): the form the explanation rules in explain.mjs match against. */
export const ruleText = (s) => richToText(s).replace(/\(1\)\/\(/g, '1/(').replace(/√\((\d+(?:\.\d+)?)\)/g, '√$1').replace(/∛\((\d+)\)/g, '∛$1')
  .replace(/([+×÷=−-])/g, ' $1 ').replace(/ - /g, ' − ').replace(/\s+/g, ' ').replace(/ \)/g, ')').replace(/\( /g, '(').trim();
