// The placements section (pages/Prep.jsx) is the biggest part of the site's code. Pages outside
// /placements don't need it, so it is fetched on its own: up front (before React starts) when a
// placements page is opened, and early (on hover or touch of a placements link) everywhere else.
let mod = null;
let pending = null;

/** The loaded module, or null if it hasn't arrived yet. */
export const prepModule = () => mod;

/** Fetches pages/Prep.jsx once; later calls share the same request. A failed fetch can be retried. */
export function loadPrep() {
  pending ??= import('../pages/Prep').then(
    (m) => (mod = m),
    (err) => {
      pending = null;
      throw err;
    },
  );
  return pending;
}
