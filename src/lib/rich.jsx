/**
 * Rich text for questions: text with \\( ... \\) pieces is typeset with KaTeX (fractions, roots, powers, bars), the rest stays plain text.
 * KaTeX (about 270 KB) is loaded only the first time a $...$ piece is shown; until it arrives, a plain-text version is shown.
 * The pre-built HTML (scripts/prerender.mjs) already has the maths as MathML, so search engines and slow phones get it too.
 */
import { useEffect, useState } from 'react';
import { richToText, texToText } from '../../content/placements/tex.mjs';

let K = null;
let loading = null;
const load = () => (loading ??= Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([m]) => { K = m.default; }));

export const hasTex = (s) => typeof s === 'string' && s.includes('\\(');

export { texToText, richToText };

export function Rich({ text }) {
  const tex = hasTex(text);
  const [ready, setReady] = useState(!!K);
  useEffect(() => {
    if (tex && !K) load().then(() => setReady(true)).catch(() => {});
  }, [tex]);
  if (!tex) return text ?? null;
  return String(text).split(/(\\\(.+?\\\))/).map((p, i) => {
    if (p.length > 4 && p.startsWith('\\(') && p.endsWith('\\)')) {
      const t = p.slice(2, -2);
      if (!ready || !K) return <span key={i} className="tex-pending">{texToText(t)}</span>;
      let html;
      try { html = K.renderToString(t, { throwOnError: false, output: 'htmlAndMathml' }); } catch { return <span key={i}>{texToText(t)}</span>; }
      return <span key={i} className="tex" dangerouslySetInnerHTML={{ __html: html }} />;
    }
    return p ? <span key={i}>{p}</span> : null;
  });
}
