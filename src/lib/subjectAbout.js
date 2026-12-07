/**
 * "About this subject" text for papers subject pages: what the subject covers, its main topics and
 * how to prepare with the papers. Written per subject in content/subjects/papers-about.json; the
 * build copies each entry to /data/about/<course>/<slug>.json, which the page fetches.
 */

/** Shown under the text: it is a general overview, not OU's official syllabus. */
export const ABOUT_NOTE = 'This is a general overview of the subject, not the official Osmania University syllabus. Check your syllabus copy for the exact units.';

/** The text for one subject, or null if there is none. */
export function loadSubjectAbout(course, slug) {
  return fetch(`/data/about/${course}/${slug}.json`)
    .then((r) => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? r.json() : null))
    .catch(() => null);
}
