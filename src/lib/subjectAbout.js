/**
 * "About this subject" text for papers and notes subject pages: what the subject covers, its main
 * topics and how to prepare (papers) or study (notes). Written per subject in
 * content/subjects/papers-about.json and notes-about.json; the build copies each entry to its own
 * small JSON file (aboutPath), which the page fetches.
 */

/** Shown under the text: it is a general overview, not OU's official syllabus. */
export const ABOUT_NOTE = 'This is a general overview of the subject, not the official Osmania University syllabus. Check your syllabus copy for the exact units.';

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
