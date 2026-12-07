// Width and height (in proportion) of the site's images, so the browser can reserve their space before
// they load. That stops the page from jumping (layout shift) and clears the PageSpeed warning
// "Image elements do not have explicit width and height". CSS still decides the shown size.
// Company logos: from each SVG's viewBox, scaled to a height of 100.
const LOGOS = {
  'accenture.svg': [380, 100], 'capgemini.svg': [429, 100], 'cognizant-genc.svg': [559, 100], 'deloitte.svg': [523, 100],
  'hcltech.svg': [546, 100], 'infosys.svg': [250, 100], 'ltimindtree.svg': [526, 100], 'tcs-nqt.svg': [150, 100],
  'tech-mahindra.svg': [353, 100], 'wipro-elite-nth.svg': [250, 100],
};
// Page header art (GIFs and pictures in /img).
const ART = { 'interview2.png': [626, 626] };

const file = (src) => String(src || '').split('/').pop().split('?')[0];

/** { width, height } for a company logo; a wide default when a new logo isn't listed yet. */
export function logoSize(src) {
  const [width, height] = LOGOS[file(src)] ?? [400, 100];
  return { width, height };
}

/** { width, height } for page header art; the GIFs are all 800 x 600. */
export function artSize(src) {
  const [width, height] = ART[file(src)] ?? [800, 600];
  return { width, height };
}
