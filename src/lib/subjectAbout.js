/**
 * "About this subject" text for papers and notes subject pages: what the subject covers, its main
 * topics and how to prepare (papers) or study (notes). Written per subject in
 * content/subjects/papers-about.json and notes-about.json; the build copies each entry to its own
 * small JSON file (aboutPath), which the page fetches.
 */

/** Shown under the text: it is a general overview, not OU's official syllabus. */
export const ABOUT_NOTE = 'An overview, not the official OU syllabus.';

/** The last heading on each kind of page, and which field of the entry goes under it. */
export const ABOUT_TIP = {
  papers: { heading: 'How to prepare with these papers', field: 'prep' },
  notes: { heading: 'How to study with these notes', field: 'study' },
};

/** Where the build writes one subject's text (papers keep their original /data/about/ path). */
export const aboutPath = (section, course, slug) => `data/${section === 'papers' ? 'about' : 'about-notes'}/${course}/${slug}.json`;

/** The text for one subject, or null if there is none. */
export function loadSubjectAbout(section, course, slug) {
  return fetch(`/${aboutPath(section, course, slug)}`)
    .then((r) => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? r.json() : null))
    .catch(() => null);
}

/**
 * Repeated questions: built from the subject's own papers (content/subjects/papers-repeated.json,
 * made by scripts/repeated-questions.py). Each entry: { q, times, sessions, short }. Shown on papers
 * pages by both the pre-render script and the site, with the same words.
 */
export const REPEATED_HEADING = 'Questions asked again and again';
export const repeatedIntro = (title, checked) =>
  `These ${title} questions and topics came up in two or more of the ${checked} papers we checked, most often first. The wording is from the newest paper; an older paper may have phrased it differently or asked about another part of the same topic.`;
export const repeatedNote = (r) => `Came up in ${r.times} papers: ${r.sessions.join(', ')}${r.short ? ' · short answer' : ''}`;
