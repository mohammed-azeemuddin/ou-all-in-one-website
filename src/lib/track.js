/**
 * Google Analytics 4 events (gtag is added by vite.config.js only when GA_ID is set; consent defaults
 * apply). Never send personal data: only ids, counts and scores. Does nothing when gtag is missing
 * (local builds without GA_ID, blockers).
 *
 * Events (mark mock_start, mock_finish and code_submit as key events in GA4):
 *   practice_answer   { topic }                                   first answer to a question in a topic
 *   mock_start        { mock_id, questions, minutes }
 *   mock_finish       { mock_id, score, total, percent }
 *   coding_paper_start{ paper_id, minutes }
 *   code_run          { problem_id, language, passed, total }
 *   code_submit       { problem_id, language, passed, total }
 *   written_submit    { kind: 'passage_recall' | 'email' | ... }
 * Traffic from the YouTube series is tagged by the links themselves
 * (?utm_source=youtube&utm_medium=video&utm_campaign=nqt-day-N); GA4 reads those without code.
 */
export function track(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
  } catch {
    /* analytics must never break the page */
  }
}
