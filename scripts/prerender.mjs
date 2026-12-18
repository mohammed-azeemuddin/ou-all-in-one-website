/**
 * Runs after `vite build`. Writes a real HTML page for every route search engines should find:
 * home, sections, courses, and one page per subject (papers and notes), each with its own title,
 * description, canonical URL, structured data and the full list of links in the HTML. The React
 * app still loads on top, so visitors get the interactive site; crawlers get the content without
 * running JavaScript. Also writes sitemap.xml and robots.txt.
 *
 *   node --experimental-strip-types scripts/prerender.mjs
 */
import { execFileSync } from 'node:child_process';
import katex from 'katex';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { collectionDocs, contentVersion, decodeDoc, readStats } from './lib/firestore.mjs';
import { FAQ } from '../src/lib/faq.js';
import { GUIDES, inline } from '../src/lib/guides.js';
import { aboutSections, CONTACT_REASONS, matchingLabs, NOTES_SECTIONS, relatedSubjects, subjectSummary, TERMS_SECTIONS, THIN_SUBJECT_MAX, TOOLS_SECTIONS } from '../src/lib/pageText.js';
import { neutralLabels, unitSortKey } from '../src/lib/fileLabel.ts';
import { ABOUT_NOTE, ABOUT_TIP, aboutPath, REPEATED_HEADING, repeatedIntro, repeatedNote } from '../src/lib/subjectAbout.js';
import { parseName, sessionSortKey } from '../src/lib/subjects.ts';

const SITE = 'https://www.ouallinone.com';
const DIST = 'dist';
const COURSES = [
  { id: 'engineering', title: 'Engineering', long: 'B.E. (Engineering)' },
  { id: 'pharmacy', title: 'Pharmacy', long: 'Pharmacy (B.Pharm, Pharm.D and M.Pharm)' },
  { id: 'bba', title: 'BBA', long: 'BBA' },
  { id: 'law', title: 'Law', long: 'Law (LL.B / BA LLB)' },
  { id: 'other', title: 'Other streams', long: 'other courses' },
];
// Test entries, and entries whose link is not a web address (e.g. "Osmania University"), are skipped.
const JUNK = /^https?:\/\/(?:www\.)?(?:cknscajk\.com|sdaggasdadyewfb\.com)\b/i;
const DRIVE_FILE = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/;
const DRIVE_FOLDER = /drive\.google\.com\/drive\/(?:mobile\/)?(?:u\/\d+\/)?folders\/([\w-]{10,})/;

/**
 * Full address of a page as Netlify serves it. Each page is written as <path>/index.html, and Netlify
 * answers /about with a 301 to /about/, so the canonical link, the sitemap and structured data must
 * all use the slash form. Otherwise Google is sent from the sitemap to a redirect and from the page
 * back to it, and reports the pages as "Page with redirect" or as duplicates.
 */
const abs = (path) => SITE + (path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// The same slug the site uses for a company's practice section pages.
const practiceSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slugify = (t) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'subject';
const today = new Date().toISOString().slice(0, 10);
const YEAR = today.slice(0, 4);
const TELEGRAM = 'https://telegram.me/ouallinone';
const INSTAGRAM = 'https://instagram.com/ouallinone';
const YOUTUBE_NQT = 'https://www.youtube.com/playlist?list=PLabyUQAMcBps';
/** "2019 to 2024" (or one year) from exam sessions such as "Dec 2023", for titles students search with a year. */
const yearSpan = (sessions) => {
  const ys = sessions.flatMap((x) => x.match(/\b(?:19|20)\d{2}\b/g) ?? []).map(Number);
  if (!ys.length) return '';
  const [a, b] = [Math.min(...ys), Math.max(...ys)];
  return a === b ? `${a}` : `${a} to ${b}`;
};

async function collection(name) {
  const out = [];
  for (const d of await collectionDocs(name)) {
    const f = d.fields ?? {};
    const name = f.name?.stringValue?.trim() ?? '';
    const url = f.url?.stringValue?.trim() ?? '';
    const updated = (f.updatedAt?.timestampValue ?? '').slice(0, 10);
    if (name && url && /^https?:\/\//i.test(url.trim()) && !JUNK.test(url)) out.push({ id: d.name.split('/').pop(), name, url, updated });
  }
  return out;
}

function group(items) {
  const map = new Map();
  for (const it of items) {
    const p = parseName(it.name);
    const slug = slugify(p.title);
    const g = map.get(slug) ?? { slug, title: p.title, items: [], codes: new Set() };
    g.items.push(it);
    if (p.code) g.codes.add(p.code);
    map.set(slug, g);
  }
  for (const g of map.values()) {
    g.items.sort((a, b) => sessionSortKey(b.name) - sessionSortKey(a.name));
    g.codes = new Set(g.items.map((i) => parseName(i.name).code).filter(Boolean)); // latest exam's code first
  }
  return [...map.values()].sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true, sensitivity: 'base' }));
}

function itemHref(it) {
  const file = it.url.match(DRIVE_FILE);
  if (file) return `/view/${file[1]}?t=${encodeURIComponent(it.name)}`;
  const folder = it.url.match(DRIVE_FOLDER);
  if (folder) return `/folder/${folder[1]}?t=${encodeURIComponent(parseName(it.name).title)}`;
  return it.url;
}

// ---------- page shell ----------
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const urls = [];
const pages = []; // every HTML file written, for the link pass at the end
const written = new Set(); // every path written, to check links inside guides
let skipped = 0; // pages written with noindex, left out of the sitemap

const NAV = `<header class="site-header"><div class="wrap header-row"><a href="/" class="brand">OU All In One</a>
<nav class="nav" aria-label="Main"><a class="nav-link" href="/papers">Papers</a><a class="nav-link" href="/notes">Notes</a><a class="nav-link" href="/labs">Labs</a><a class="nav-link" href="/placements">Placements</a><a class="nav-link" href="/guides">Guides</a><a class="nav-link" href="/tools">Tools</a></nav></div></header>`;
const FOOT = `<footer class="site-footer"><div class="wrap"><p>OU All In One: free papers, notes, lab manuals and placement prep for Osmania University students. <a href="/guides">Guides</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy.html">Privacy policy</a> · <a href="/terms">Terms and disclaimer</a> · <a href="${TELEGRAM}">Job updates on Telegram</a> · <a href="${YOUTUBE_NQT}">TCS NQT 2027 on YouTube</a> · <a href="${INSTAGRAM}">Instagram</a></p>
<p class="footer-note">OU All In One is an independent student project and is not affiliated with, endorsed by or connected to Osmania University.</p></div></footer>`;

function crumbs(list) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  };
}

/**
 * The sitemap's <lastmod> for each page is the day its content last changed, not the build day
 * (every page dated the same day reads as mass-generated). content/page-dates.json keeps a hash of
 * each page's words with the date they last changed; a local build updates it and it is committed,
 * so a Netlify build only moves the date of pages whose content differs (for example a subject that
 * got a new paper in Firestore since). `updated` (newest upload, a guide's date) is used when later.
 * A page seen for the first time takes `updated` or the date of the last commit to the site's content.
 */
const COMPANY_SUBPAGES_INDEXED = false;
const DATES_FILE = join('content', 'page-dates.json');
const oldDates = existsSync(DATES_FILE) ? JSON.parse(readFileSync(DATES_FILE, 'utf8')) : {};
const newDates = {};
let gitDate = today;
try {
  gitDate = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'content', 'src', 'scripts'], { encoding: 'utf8' }).trim() || today;
} catch {}
function pageDate(path, content, updated) {
  const hash = createHash('sha1').update(JSON.stringify(content)).digest('hex').slice(0, 16);
  const old = oldDates[path];
  const changed = old && old[0] === hash ? old[1] : old ? today : updated || gitDate;
  const date = updated && updated > changed ? updated : changed;
  newDates[path] = [hash, date];
  return date;
}

/**
 * `index: false` keeps a page out of Google and out of the sitemap (pages that are only a link or a
 * start button). `file` writes to that file instead of <path>/index.html (used for 404.html).
 */
function write(path, { title, description, h1, intro, body, jsonld = [], priority = 0.6, faq, index = true, file: outFile, updated }) {
  const url = abs(path);
  const lastmod = pageDate(path, { title, description, h1, intro, body, jsonld, faq }, updated);
  if (faq?.length) {
    // The same questions are shown by the site's <Faq> component, so the structured data matches the page.
    body += `<h2>Frequently asked questions</h2><dl>${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>`;
    jsonld = [...jsonld, { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  }
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${index ? 'index, follow, max-snippet:-1, max-image-preview:large' : 'noindex, follow'}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="OU All In One" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${SITE}/logo512.png" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    ...jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...j }).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<meta property="og:[^>]*>\s*/g, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${NAV}<main class="page"><section class="page-hero"><div class="wrap"><h1>${esc(h1)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ''}</div></section><section class="section"><div class="wrap narrow">${body}</div></section></main>${FOOT}</div>`);
  pages.push(outFile ? join(DIST, outFile) : path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html'));
  const file = outFile ? join(DIST, outFile) : path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.add(path);
  if (index) urls.push({ loc: url, priority, lastmod });
  else skipped++;
}

const paras = (ps) => ps.map((p) => `<p>${esc(p)}</p>`).join('');
/** Guide text: [words](/path) becomes a link; every link is recorded so the build can check it leads to a real page. */
const guideLinks = new Set();
const rich = (t) => inline(t).map((x) => (typeof x === 'string' ? esc(x) : (guideLinks.add(x.href), `<a href="${esc(x.href)}">${esc(x.text)}</a>`))).join('');
const dur = (min) => (min % 60 ? `${min} minutes` : `${min / 60} hour${min === 60 ? '' : 's'}`);
// What each subject covers, written per subject and per section (content/subjects/<section>-about.json, keyed course/slug).
const ABOUT = Object.fromEntries(['papers', 'notes'].map((sec) => [sec, JSON.parse(readFileSync(join('content', 'subjects', `${sec}-about.json`), 'utf8'))]));
// Questions that came back across a subject's papers (content/subjects/papers-repeated.json, keyed course/slug).
const REPEATED = JSON.parse(readFileSync(join('content', 'subjects', 'papers-repeated.json'), 'utf8'));
const repeatedHtml = (title, r) =>
  r ? `<h2>${esc(REPEATED_HEADING)}</h2><p>${esc(repeatedIntro(title, r.checked))}</p><ol class="repeated">${r.items.map((x) => `<li>${esc(x.q)} <span class="muted">${esc(repeatedNote(x))}</span></li>`).join('')}</ol>` : '';
const aboutHtml = (section, title, a) => {
  if (!a) return '';
  const t = ABOUT_TIP[section];
  return `<h2>About ${esc(title)}</h2><p>${esc(a.about)}</p><h2>Main topics</h2><ul>${a.topics.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h2>${esc(t.heading)}</h2><p>${esc(a[t.field])}</p><p class="muted">${esc(ABOUT_NOTE)}</p>`;
};
const list = (rows) => `<ul class="seo-list">${rows.map(([href, text, note]) => `<li><a href="${esc(href)}">${esc(text)}</a>${note ? ` <span class="muted">${esc(note)}</span>` : ''}</li>`).join('')}</ul>`;

// ---------- data ----------
const data = {};
for (const section of ['papers', 'notes']) {
  for (const c of COURSES) data[`${section}:${c.id}`] = group(await collection(`${c.id}_${section === 'papers' ? 'qp' : 'notes'}`));
}
let folders = {};
try {
  folders = JSON.parse(readFileSync(join(DIST, 'data', 'folders.json'), 'utf8')).folders ?? {};
} catch {}
const totalPapers = COURSES.reduce((a, c) => a + data[`papers:${c.id}`].reduce((x, g) => x + g.items.length, 0), 0);
// Homepage numbers and newest papers, as a static file: the homepage reads this instead of
// downloading every papers/notes collection from Firestore on each visit.
let latest = [];
{
  const all = COURSES.flatMap((c) => data[`papers:${c.id}`].flatMap((g) => g.items.map((it) => ({ ...it, course: c.title }))));
  latest = all
    .filter((i) => parseName(i.name).session)
    .sort((a, b) => sessionSortKey(b.name) - sessionSortKey(a.name) || parseName(a.name).title.localeCompare(parseName(b.name).title))
    .slice(0, 12);
  const notes = COURSES.reduce((a, c) => a + data[`notes:${c.id}`].reduce((x, g) => x + g.items.length, 0), 0);
  // Items per course, so the Papers and Notes pages can show counts and hide courses with nothing yet.
  const counts = Object.fromEntries(['papers', 'notes'].flatMap((section) => COURSES.map((c) => [`${section}:${c.id}`, data[`${section}:${c.id}`].reduce((x, g) => x + g.items.length, 0)])));
  const home = JSON.stringify({ updated: today, papers: totalPapers, notes, latest, counts });
  // Search index: every subject's title, codes and link, so site search needs no Firestore reads.
  const search = JSON.stringify(['papers', 'notes'].flatMap((section) => COURSES.flatMap((c) => data[`${section}:${c.id}`].map((g) => ({ h: `/${section}/${c.id}/${g.slug}`, t: g.title, c: c.title, s: section, n: g.items.length, k: [...g.codes] })))));
  for (const dir of [join(DIST, 'data'), join('public', 'data')]) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'home.json'), home);
    writeFileSync(join(dir, 'search.json'), search);
  }
}
// Full papers / notes / lab lists as static files, so opening a course on the website costs no
// Firestore reads. Each file records contentVersion; when it is raised after new uploads, the browser
// sees a newer live version and reads Firestore directly until the next deploy rebuilds these files.
{
  const v = await contentVersion();
  const names = [...COURSES.flatMap((c) => [`${c.id}_qp`, `${c.id}_notes`]), 'lab_manuals'];
  for (const name of names) {
    const docs = await collectionDocs(name);
    const body = JSON.stringify({ v, items: docs.map(decodeDoc) });
    for (const dir of [join(DIST, 'data', 'col'), join('public', 'data', 'col')]) {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, `${name}.json`), body);
    }
  }
}

// ---------- pages ----------
/** Links shown under a company's written guide (see `guide` in content/placements/companies.mjs); the React page uses the same list. */
const READ_NEXT = [
  ['/guides/tell-me-about-yourself-for-freshers', 'Tell me about yourself: a guide for freshers'],
  ['/guides/aptitude-test-time-management', 'Time management in an aptitude test'],
  ['/placements/interview-questions/oop', 'OOP interview questions with answers'],
  ['/placements/interview-questions/dbms', 'DBMS interview questions with answers'],
  ['/placements/interview-questions/hr', 'HR interview questions with answers'],
  ['/placements/coding', 'Previous year coding questions'],
];
/** How many files a subject page lists: each paper, or each PDF in a notes folder (a folder with none counts as one link). */
const fileCount = (section, g) =>
  section === 'papers' ? g.items.length : g.items.reduce((n, it) => n + Math.max(1, (folders[it.url.match(DRIVE_FOLDER)?.[1]] ?? []).filter((e) => e.kind === 'pdf').length), 0);
/** Pharmacy lists three programmes; subject slugs start "pharm-d-" / "m-pharm-" (see the app's programFor). */
const programOfSlug = (slug) => (slug.startsWith('pharm-d-') ? 'Pharm.D' : slug.startsWith('m-pharm-') ? 'M.Pharm' : 'B.Pharm');
const PROGRAM_LONG = { 'B.Pharm': 'B.Pharmacy', 'Pharm.D': 'Pharm.D', 'M.Pharm': 'M.Pharmacy' };
// Lab manuals are loaded first: subject pages link to the manual for the same subject.
const LABS = (await collectionDocs('lab_manuals'))
  .map(decodeDoc)
  .filter((x) => typeof x.name === 'string' && x.name.trim() && typeof x.url === 'string' && /^https:\/\//.test(x.url))
  .map((x) => ({ ...x, title: x.name.replace(/\s*\((?:CSE|IT|AI&DS|ECE|EEE|Mech|Civil)\)\s*$/, '').trim() }))
  .sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true, sensitivity: 'base' }));

/** Home: written once the placement index is loaded, so it can link every section and topic. */
function writeHome(idx) {
  const count = (section, c) => data[`${section}:${c.id}`].reduce((x, g) => x + g.items.length, 0);
  const withPapers = COURSES.filter((c) => count('papers', c));
  const withNotes = COURSES.filter((c) => data[`notes:${c.id}`].length);
  const about = aboutSections({ papers: totalPapers, labs: LABS.length });
  write('/', {
    title: 'OU Previous Question Papers, Notes, Lab Manuals and Placement Prep | OU All In One',
    description: `Free Osmania University (OU) previous year question papers and notes as PDF: ${totalPapers}+ papers for B.E. Engineering, Pharmacy (B.Pharm, Pharm.D, M.Pharm), BBA and Law. Plus lab manuals and free placement preparation with mock tests. No sign-up.`,
    h1: 'OU previous question papers and notes, free',
    intro: 'Osmania University papers and notes for Engineering, Pharmacy, BBA, Law and more, plus free placement prep: company-wise questions and timed mock tests for TCS, Infosys, Wipro, Accenture and others.',
    priority: 1,
    faq: FAQ.home,
    body: `${paras(about[0][1])}<p><a href="/about">More about OU All In One</a></p>
<h2>Question papers by course</h2>${list(withPapers.map((c) => [`/papers/${c.id}`, `OU ${c.title} previous question papers`, `${count('papers', c)} papers`]))}
${latest.length ? `<h2>Latest question papers</h2>${list(latest.map((it) => { const p = parseName(it.name); return [itemHref(it), `${p.title}${p.session ? ` · ${p.session}` : ''}`, it.course]; }))}` : ''}
<h2>Notes by course</h2>${list(withNotes.map((c) => [`/notes/${c.id}`, `OU ${c.title} notes`, `${data[`notes:${c.id}`].length} subjects`]))}
<h2>Lab manuals</h2><p>${LABS.length} lab manuals for B.E. lab courses, each one the PDF an OU-affiliated college published on its own website. <a href="/labs">See all lab manuals and viva questions</a>.</p>
<h2>Placement preparation</h2><p>Written by us and free for students of any college: practice questions with worked answers, company test patterns, timed mock tests, coding questions and interview questions.</p>
${[...idx.sections, ...idx.languages].map((g) => `<h3><a href="/placements/${g.id}">${esc(g.title)}</a></h3><p>${esc(g.blurb)}</p>${list(g.topics.map((t) => [`/placements/${g.id}/${t.id}`, `${t.title} questions`, `${t.count} questions`]))}`).join('')}
<h3><a href="/placements/companies">Company-wise preparation</a></h3>${list(idx.companies.map((c) => [`/placements/companies/${c.id}`, `${c.name} test pattern, tips and mock tests`, c.full]))}
<h3>Coding and interviews</h3>${list([['/placements/coding', 'Previous year coding questions asked by companies', `${idx.coding.length} problems`], ...(idx.interviews ? [['/placements/interviews', 'Interview experiences', `${idx.interviews.companies.length} companies`], ...idx.interviews.subjects.map((x) => [`/placements/interview-questions/${x.id}`, `${x.title} interview questions with answers`, `${x.count} questions`])] : [])])}
<h2>Guides</h2>${list(GUIDES.map((g) => [`/guides/${g.id}`, g.title]))}
<h2>Tools</h2>${list([['/tools', 'SGPA and attendance calculators']])}`,
    jsonld: [
      { '@type': 'WebSite', name: 'OU All In One', url: SITE, potentialAction: { '@type': 'SearchAction', target: `${SITE}/search?q={search_term_string}`, 'query-input': 'required name=search_term_string' } },
      { '@type': 'Organization', name: 'OU All In One', url: SITE, logo: `${SITE}/logo512.png`, sameAs: ['https://telegram.me/ouallinone', 'https://instagram.com/ouallinone', 'https://play.google.com/store/apps/details?id=com.azeem.ou_app2', 'https://apps.apple.com/in/app/ou-notes-papers-lab-placements/id6833496974'] },
    ],
  });
}

for (const section of ['papers', 'notes']) {
  const S = section === 'papers' ? { title: 'Previous Question Papers', what: 'previous question papers', noun: 'papers' } : { title: 'Notes', what: 'notes', noun: 'notes' };
  write(`/${section}`, {
    title: section === 'papers' ? 'OU Previous Year Question Papers PDF: B.E., B.Pharm, Pharm.D, M.Pharm, BBA, Law | OU All In One' : 'OU Notes PDF: Engineering, Pharmacy, BBA, Law | OU All In One',
    description: section === 'papers'
      ? `Download Osmania University (OU) previous year question papers as PDF: ${totalPapers}+ papers, subject-wise, for B.E. Engineering, B.Pharm, Pharm.D, M.Pharm, BBA and Law. Free, no sign-up.`
      : 'Osmania University (OU) notes as PDF, subject-wise, for Engineering, Pharmacy, BBA and Law. Read online or download free, no sign-up.',
    h1: section === 'papers' ? 'OU previous question papers' : 'OU notes and references',
    intro: section === 'papers' ? 'Osmania University previous year question papers as PDF. Pick your course to browse by subject and year.' : 'Osmania University notes as PDF, printed and handwritten. Pick your course.',
    faq: FAQ[section],
    body: list(COURSES.filter((c) => data[`${section}:${c.id}`].length).map((c) => [`/${section}/${c.id}`, `${c.title} ${S.what}`, c.long])) // same as the React page: courses with subjects only
      + (section === 'notes' ? NOTES_SECTIONS.map(([h, ps]) => `<h2>${esc(h)}</h2>${paras(ps)}`).join('') + '<h2>Read more</h2>' + list([['/guides/how-to-use-previous-question-papers', 'How to use previous question papers'], ['/guides/lab-external-and-viva-preparation', 'Lab external and viva preparation']]) : ''),
    priority: 0.9,
    jsonld: [crumbs([['Home', '/'], [S.title, `/${section}`]])],
  });
  for (const c of COURSES) {
    const groups = data[`${section}:${c.id}`];
    const count = groups.reduce((x, g) => x + g.items.length, 0);
    write(`/${section}/${c.id}`, {
      title: `OU ${c.title} ${section === 'papers' ? 'Previous Year Question Papers PDF' : 'Notes PDF'}${count ? ` (${count} ${S.noun})` : ''} | OU All In One`,
      description: `Osmania University (OU) ${c.long} ${section === 'papers' ? 'previous year question papers' : 'notes'}, subject-wise: ${groups.length} subjects${groups.length ? `, including ${groups.slice(0, 4).map((g) => g.title).join(', ')}` : ''}. Read online or download the PDF free, no sign-up.`,
      h1: `OU ${c.id === 'other' ? 'other streams' : c.title} ${S.what}`,
      intro: `Osmania University ${c.long}. ${groups.length} subjects, A to Z.`,
      // A course with fewer than 5 indexed subjects is only a short list of mostly hidden pages: keep it out of Google.
      index: groups.filter((g) => fileCount(section, g) > THIN_SUBJECT_MAX).length >= 5,
      faq: section === 'papers' && c.id === 'pharmacy' ? FAQ.pharmacyPapers : undefined,
      body: !groups.length
        ? '<p>New material is added regularly.</p>'
        : section === 'papers' && c.id === 'pharmacy'
          ? ['B.Pharm', 'Pharm.D', 'M.Pharm'].map((prog) => `<h2>OU ${prog} question papers</h2>${list(groups.filter((g) => programOfSlug(g.slug) === prog).map((g) => [`/${section}/${c.id}/${g.slug}`, g.title, `${g.items.length} ${g.items.length === 1 ? 'paper' : 'papers'}`]))}`).join('')
          : list(groups.map((g) => [`/${section}/${c.id}/${g.slug}`, g.title, `${g.items.length} ${g.items.length === 1 ? (section === 'papers' ? 'paper' : 'set') : section === 'papers' ? 'papers' : 'sets'}`])),
      priority: 0.8,
      jsonld: [crumbs([['Home', '/'], [S.title, `/${section}`], [c.title, `/${section}/${c.id}`]])],
    });
    for (const g of groups) {
      const codes = [...g.codes];
      const cl = c.id === 'pharmacy' ? PROGRAM_LONG[programOfSlug(g.slug)] : c.long;
      const sessions = g.items.map((i) => parseName(i.name).session).filter(Boolean);
      const path = `/${section}/${c.id}/${g.slug}`;
      let rows;
      if (section === 'papers') {
        rows = g.items.map((it) => {
          const p = parseName(it.name);
          return [itemHref(it), `${p.title}${p.session ? ` · ${p.session}` : ''} question paper`, p.code ? `code ${p.code}` : ''];
        });
      } else {
        rows = [];
        for (const it of g.items) {
          const folder = it.url.match(DRIVE_FOLDER)?.[1];
          const entries = folder ? folders[folder] : null;
          if (entries?.length) {
            const files = entries.filter((e) => e.kind === 'pdf').sort((a, b) => unitSortKey(a.name) - unitSortKey(b.name));
            const labels = neutralLabels(files.map((f) => f.name));
            files.forEach((f, i) => rows.push([`/view/${f.id}?t=${encodeURIComponent(`${g.title} · ${labels[i]}`)}`, `${g.title} notes · ${labels[i]}`, '']));
            if (!files.length) rows.push([itemHref(it), `${g.title} notes folder`, '']);
          } else rows.push([itemHref(it), `${g.title} notes`, '']);
        }
      }
      const related = relatedSubjects(groups, g.slug);
      const what = section === 'papers' ? 'previous question papers' : 'notes';
      // What else the site has for this subject: the other section's page and a matching lab manual.
      const other = section === 'papers' ? 'notes' : 'papers';
      const twin = data[`${other}:${c.id}`].find((x) => x.slug === g.slug);
      const labs = matchingLabs(g.title, LABS);
      const also = [
        ...(twin ? [[`/${other}/${c.id}/${twin.slug}`, `${g.title} ${other === 'papers' ? 'previous question papers' : 'notes'}`, other === 'papers' ? `${twin.items.length} ${twin.items.length === 1 ? 'paper' : 'papers'}` : '']] : []),
        ...labs.map((l) => [l.url, `${l.title} manual`, 'lab manual']),
      ];
      const summary = subjectSummary({ section, title: g.title, courseLong: cl, sessions, codes, files: rows.length });
      const about = ABOUT[section][`${c.id}/${g.slug}`] ?? null;
      const repeated = section === 'papers' ? (REPEATED[`${c.id}/${g.slug}`] ?? null) : null;
      // The React page fetches the same text, so visitors and search engines read the same words.
      if (about || repeated) {
        for (const root of [DIST, 'public']) {
          const file = join(root, aboutPath(section, c.id, g.slug));
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, JSON.stringify({ ...(about ?? {}), ...(repeated ? { repeated } : {}) }));
        }
      }
      write(path, {
        index: rows.length > THIN_SUBJECT_MAX, // one or two files is a thin page, written overview or not
        updated: g.items.map((i) => i.updated).filter(Boolean).sort().pop(),
        title: `${g.title} ${what === 'notes' ? 'Notes PDF' : `Previous Question Papers${yearSpan(sessions) ? ` ${yearSpan(sessions)}` : ''}`} | OU ${c.title}${codes.length ? ` (${codes[0]})` : ''}`,
        description:
          section === 'papers'
            ? `${g.title} previous year question papers, Osmania University (OU) ${cl}${sessions.length ? `: ${sessions.slice(0, 5).join(', ')}` : ''}${codes.length ? `. Subject code ${codes.join(', ')}` : ''}. Read online or download the PDF free.`
            : `${g.title} notes PDF for Osmania University (OU) ${cl}, unit by unit. Read online or download free, no sign-up.`,
        h1: `${g.title} ${what}`,
        intro: `Osmania University ${cl}${codes.length ? ` · subject code ${codes.join(', ')}` : ''}${sessions.length ? ` · ${sessions.length} ${sessions.length === 1 ? 'exam' : 'exams'}` : ''}.`,
        body: `${list(rows)}${repeatedHtml(g.title, repeated)}${aboutHtml(section, g.title, about)}${paras(summary)}${also.length ? `<h2>Also for ${esc(g.title)}</h2>${list(also)}` : ''}${related.length ? `<h2>More ${esc(c.title)} subjects</h2>${list(related.map((x) => [`/${section}/${c.id}/${x.slug}`, x.title]))}` : ''}<p><a href="/${section}/${c.id}">All ${esc(c.title)} ${section === 'papers' ? 'question papers' : 'notes'}, A to Z</a></p>`,
        priority: 0.7,
        jsonld: [
          crumbs([['Home', '/'], [S.title, `/${section}`], [c.title, `/${section}/${c.id}`], [g.title, path]]),
          { '@type': 'CollectionPage', name: `${g.title} ${what}`, url: abs(path), isPartOf: { '@type': 'WebSite', url: SITE }, about: { '@type': 'Thing', name: g.title } },
        ],
      });
    }
  }
}

// Lab manuals: every manual in the HTML, grouped by branch, so search engines see the list visitors see.
{
  const BRANCH = { cse: 'CSE, IT and AI&DS', ece: 'ECE', eee: 'EEE', mech: 'Mechanical', civil: 'Civil' };
  const labs = LABS;
  const groups = [...Object.entries(BRANCH), ['', 'First year and common']]
    .map(([id, label]) => [label, labs.filter((x) => (x.branch ?? '') === id || (!id && !BRANCH[x.branch]))])
    .filter(([, items]) => items.length);
  const college = (x) => String(x.source ?? '').split(' · ')[0].replace(/^Muffakham Jah College of Engineering and Technology \(MJCET\)$/, 'MJCET').replace(/^Methodist College of Engineering and Technology$/, 'Methodist');
  write('/labs', {
    title: 'OU Lab Manuals and Viva Questions PDF | OU All In One',
    description: `${labs.length} lab manuals for Osmania University (OU) B.E. labs: CSE, IT, ECE, EEE, Mechanical, Civil and first year. Open the PDF free, no sign-up.`,
    h1: 'OU lab manuals and viva questions',
    intro: `${labs.length} lab manuals for B.E. lab courses, published by OU-affiliated colleges on their websites. Experiments, procedures and viva questions for internals and externals.`,
    priority: 0.8,
    body: groups.map(([label, items]) => `<h2>${esc(label)} lab manuals</h2>${list(items.map((x) => [x.url, `${x.title} manual`, [x.semester ? `Sem ${x.semester}` : '', college(x)].filter(Boolean).join(' · ')]))}`).join('') + '<p class="muted">Each manual is the college’s own PDF, linked from its website. Experiments can differ slightly between colleges and syllabus years.</p>',
    jsonld: [crumbs([['Home', '/'], ['Lab manuals', '/labs']])],
  });
}

write('/tools', {
  title: 'SGPA, CGPA and Attendance Calculator (OU) | OU All In One',
  description: 'Calculate your SGPA with OU CBCS grades, and how many classes you can skip at 75% attendance.',
  h1: 'SGPA and attendance calculators',
  body: '<h2>SGPA calculator</h2><p>Enter the credits and the grade (O, A+, A, B+, B, C or F) for each subject. SGPA is the sum of credits × grade points, divided by the total credits. The grade points used are O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5 and F = 0.</p><h2>Attendance calculator</h2><p>Enter the classes held and the classes you attended. It shows your percentage, and how many classes you can still miss, or must attend in a row, to stay at 75%.</p>' + TOOLS_SECTIONS.map(([h, ps]) => `<h2>${esc(h)}</h2>${paras(ps)}`).join('') + '<h2>Read more</h2>' + list([['/guides/sgpa-and-cgpa-explained', 'SGPA and CGPA explained'], ['/guides/attendance-75-percent-how-many-classes', '75% attendance: how many classes can you miss?']]),
  priority: 0.5,
  jsonld: [crumbs([['Home', '/'], ['Tools', '/tools']])],
});
write('/about', {
  title: 'About OU All In One: Free OU Papers, Notes and Placement Prep',
  description: 'What OU All In One is, who runs it, where its question papers, notes, lab manuals and placement questions come from, and how to reach us. Not affiliated with Osmania University.',
  h1: 'About OU All In One',
  intro: 'A free, independent study site and app for Osmania University students.',
  body: aboutSections({ papers: totalPapers, labs: LABS.length }).map(([h, ps]) => `<h2>${esc(h)}</h2>${paras(ps)}`).join('') + `<h2>Contact</h2><p>Email <a href="mailto:ouallinone@gmail.com">ouallinone@gmail.com</a>, or see the <a href="/contact">contact page</a>. Our <a href="/privacy.html">privacy policy</a> explains what the website and the app do with data.</p>`,
  priority: 0.5,
  jsonld: [crumbs([['Home', '/'], ['About', '/about']]), { '@type': 'AboutPage', name: 'About OU All In One', url: abs('/about') }],
});
write('/contact', {
  title: 'Contact OU All In One: Share Papers, Report a File, Removal Requests',
  description: 'Email ouallinone@gmail.com to share question papers or notes, report a wrong or broken file, or request a removal. Job updates are on Telegram.',
  h1: 'Contact OU All In One',
  intro: 'Questions, ideas, or a paper to share? Every message is read.',
  body: `<p>Email: <a href="mailto:ouallinone@gmail.com">ouallinone@gmail.com</a><br />Telegram: <a href="${TELEGRAM}">telegram.me/ouallinone</a><br />Instagram: <a href="${INSTAGRAM}">@ouallinone</a></p>${CONTACT_REASONS.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('')}<p>OU All In One is run by an independent developer (TR Studios). <a href="/about">More about the site</a>.</p>`,
  priority: 0.5,
  jsonld: [crumbs([['Home', '/'], ['Contact', '/contact']]), { '@type': 'ContactPage', name: 'Contact OU All In One', url: abs('/contact') }],
});
write('/terms', {
  title: 'Terms of Use and Disclaimer | OU All In One',
  description: 'The rules for using OU All In One: study use only, not affiliated with Osmania University, accuracy of papers and notes, copyright removal requests, advertising and links.',
  h1: 'Terms of use and disclaimer',
  intro: 'The short, plain rules for using OU All In One.',
  body: TERMS_SECTIONS.map(([h, ps]) => `<h2>${esc(h)}</h2>${paras(ps)}`).join('') + `<p>See also the <a href="/about">about page</a>, the <a href="/contact">contact page</a> and our <a href="/privacy.html">privacy policy</a>.</p>`,
  priority: 0.3,
  jsonld: [crumbs([['Home', '/'], ['Terms', '/terms']])],
});
// Guides: original articles (src/lib/guides.js), one page each.
write('/guides', {
  title: 'Study and Placement Guides for Students | OU All In One',
  description: 'Guides written for OU All In One: how to study from previous question papers, SGPA and CGPA explained, the 75% attendance arithmetic, an 8-week placement plan, resume and interview preparation.',
  h1: 'Study and placement guides',
  intro: 'Written for this site: how to study from previous papers, work out your SGPA and attendance, and prepare for placements and interviews.',
  body: GUIDES.map((g) => `<h2><a href="/guides/${g.id}">${esc(g.title)}</a></h2><p>${esc(g.description)}</p>`).join(''),
  priority: 0.8,
  jsonld: [crumbs([['Home', '/'], ['Guides', '/guides']])],
});
for (const g of GUIDES) {
  const block = (b) => (typeof b === 'string' ? `<p>${rich(b)}</p>` : `<${b.ol ? 'ol' : 'ul'}>${(b.ol ?? b.ul).map((x) => `<li>${rich(x)}</li>`).join('')}</${b.ol ? 'ol' : 'ul'}>`);
  write(`/guides/${g.id}`, {
    title: `${g.title} | OU All In One`,
    description: g.description,
    h1: g.title,
    intro: g.intro,
    updated: g.updated,
    body: `<p class="muted">By OU All In One · Updated ${g.updated}</p>${g.sections.map(([h, blocks]) => `<h2>${esc(h)}</h2>${blocks.map(block).join('')}`).join('')}<h2>More guides</h2>${list(GUIDES.filter((x) => x.id !== g.id).map((x) => [`/guides/${x.id}`, x.title]))}`,
    priority: 0.8,
    jsonld: [
      crumbs([['Home', '/'], ['Guides', '/guides'], [g.title, `/guides/${g.id}`]]),
      { '@type': 'Article', headline: g.title, description: g.description, dateModified: g.updated, datePublished: g.updated, author: { '@type': 'Organization', name: 'OU All In One', url: SITE }, publisher: { '@type': 'Organization', name: 'OU All In One', logo: { '@type': 'ImageObject', url: `${SITE}/logo512.png` } }, mainEntityOfPage: abs(`/guides/${g.id}`) },
    ],
  });
}
// Netlify serves this file, with a real 404 status, for any address that is not a page (see public/_redirects).
write('/404', {
  file: '404.html',
  index: false,
  title: 'Page not found | OU All In One',
  description: 'This page does not exist on OU All In One.',
  h1: 'Page not found',
  intro: 'That page doesn’t exist any more.',
  body: `<p>Try one of these instead:</p>${list([['/', 'Home'], ['/papers', 'Previous question papers'], ['/notes', 'Notes'], ['/labs', 'Lab manuals'], ['/placements', 'Placement preparation'], ['/contact', 'Contact']])}`,
});

// ---------- placement prep ----------
{
  const P = (rel) => JSON.parse(readFileSync(join(DIST, 'data', 'placements', rel), 'utf8'));
  const idx = P('index.json');
  const groups = [...idx.sections, ...idx.languages];
  // Maths: \\( ... \\) pieces become MathML (no stylesheet needed, indexable); everything else is escaped text.
  const rich = (s) => String(s).split(/(\\\(.+?\\\))/).map((p) => (p.length > 4 && p.startsWith('\\(') && p.endsWith('\\)') ? katex.renderToString(p.slice(2, -2), { throwOnError: false, output: 'mathml' }) : esc(p))).join('');
  const qHtml = (q, n) => {
    const passage = q.passage ? `<p class="muted"><b>Passage (${esc(q.passage.title)}):</b> ${esc(q.passage.text)}</p>` : '';
    const code = (q.code ? `<pre class="code"><code>${esc(q.code)}</code></pre>` : '') + (q.svg ? `<div class="q-figure">${q.svg}</div>` : ''); // svg is drawn by our build script
    const opts = `<ol type="A">${q.options.map((o) => `<li>${rich(o)}</li>`).join('')}</ol>`;
    const lines = String(q.ex ?? '').split('\n').filter(Boolean);
    const method = lines.find((l) => l.startsWith('How to solve:'));
    const steps = lines.filter((l) => l.startsWith('Step:')).map((l) => `<li>${rich(l.slice(5).trim())}</li>`).join('');
    const shortcut = lines.find((l) => l.startsWith('Shortcut:'));
    const key = lines.find((l) => l.startsWith('Key idea:'));
    const others = lines.filter((l) => l.startsWith('Not:')).map((l) => `<li>${rich(l.slice(4).trim())}</li>`).join('');
    const remember = lines.find((l) => l.startsWith('Remember:'));
    const plain = lines.filter((l) => !/^(How to solve|Key idea|Step|Not|Shortcut|Remember):/.test(l)).map((l) => `<p>${rich(l)}</p>`).join('');
    const ex = `${method ? `<p><b>How to solve:</b> ${rich(method.slice(13).trim())}</p>` : ''}${key ? `<p><b>Key idea:</b> ${rich(key.slice(9).trim())}</p>` : ''}${steps ? `<ol>${steps}</ol>` : ''}${plain}${others ? `<p><b>Why not the others:</b></p><ul>${others}</ul>` : ''}${shortcut ? `<p><b>Shortcut:</b> ${rich(shortcut.slice(9).trim())}</p>` : ''}${remember ? `<p><b>Remember:</b> ${rich(remember.slice(9).trim())}</p>` : ''}`;
    return `<div class="q-card">${passage}<p class="q-text"><b>${n}.</b> ${rich(q.q)}</p>${code}${opts}<details><summary>Answer</summary><p><b>${'ABCD'[q.a]}. ${rich(q.options[q.a])}</b></p>${ex}</details></div>`;
  };
  const mockList = (ms) => list(ms.map((m) => [`/placements/mock/${m.id}`, m.title, `${m.questions} questions · ${m.minutes} min`]));
  writeHome(idx);
  write('/placements', {
    title: `Free Placement Preparation Course ${YEAR}: Aptitude, Coding, Interviews, Mock Tests | OU All In One`,
    description: 'Free placement preparation course for freshers: aptitude, reasoning, verbal and technical MCQs with answers, previous year company questions, interview experiences and mock tests for TCS NQT, Infosys, Wipro, Accenture, Cognizant and more.',
    h1: 'Free placement preparation',
    intro: 'A free placement preparation course for freshers: aptitude, reasoning, verbal and technical practice with worked answers, previous year company questions, interview experiences and timed mock tests for TCS, Infosys, Wipro, Accenture and more.',
    priority: 0.9,
    faq: FAQ.placements,
    body: `<p><a href="${TELEGRAM}">Looking for a job? Join our Telegram: job offers, referrals, interview tips and tricks (telegram.me/ouallinone)</a> · <a href="${YOUTUBE_NQT}">TCS NQT 2027 preparation on YouTube</a></p>${idx.companies.some((c) => c.asked) ? `<h2>Previous year questions</h2>${list(idx.companies.filter((c) => c.asked).map((c) => [`/placements/asked/${c.id}`, `${c.name} previous year questions with solutions`, `${c.asked} questions`]))}` : ''}<h2>Coding and interviews</h2>${list([['/placements/coding', 'Previous year coding questions asked by companies', `${idx.coding.length} problems`], ...(idx.interviews ? [['/placements/interviews', 'Interview experiences and interview questions with answers', `${idx.interviews.companies.length} companies`]] : [])])}<h2>Company-wise preparation</h2>${list(idx.companies.map((c) => [`/placements/companies/${c.id}`, `${c.name} preparation and mock tests`, c.full]))}<h2>Practise by section</h2>${list(idx.sections.map((s) => [`/placements/${s.id}`, s.title, s.blurb]))}${idx.languages.length ? `<h2>Programming and AI</h2>${list(idx.languages.map((l) => [`/placements/${l.id}`, `${l.title} MCQs`, l.blurb]))}` : ''}`,
    jsonld: [crumbs([['Home', '/'], ['Placements', '/placements']])],
  });
  for (const g of groups) {
    write(`/placements/${g.id}`, {
      title: `${g.title} Questions and Mock Tests for Placements | OU All In One`,
      description: `${g.title} practice for campus placements: ${g.topics.length} topics with answers and explanations, and 3 timed mock tests. ${g.blurb}`,
      h1: `${g.title} for placements`,
      intro: g.blurb,
      priority: 0.8,
      body: `<h2>Topics</h2>${list(g.topics.map((t) => [`/placements/${g.id}/${t.id}`, `${t.title} questions`, `${t.count} questions`]))}<h2>Mock tests</h2>${mockList(g.mocks.filter((m) => !m.topic))}`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], [g.title, `/placements/${g.id}`]])],
    });
    for (const t of g.topics) {
      const data = P(`t/${g.id}/${t.id}.json`);
      write(`/placements/${g.id}/${t.id}`, {
        title: `${data.title} Questions and Answers for Placements (${g.title}) | OU All In One`,
        description: `${data.questions.length} ${data.title} questions with answers and explanations for TCS, Infosys, Wipro and other placement tests. ${data.desc}`,
        h1: `${data.title} questions`,
        intro: data.desc,
        priority: 0.7,
        body: (data.formulae ? `<h2>Formulae to remember</h2>${data.formulae.map((f) => `<h3>${esc(f.title)}</h3><ul>${f.items.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>`).join('')}` : '') + data.questions.map((q, i) => qHtml(q, i + 1)).join('') + (g.mocks.some((m) => m.topic === t.id) ? `<h2>Mock test</h2>${mockList(g.mocks.filter((m) => m.topic === t.id))}` : '') + `<h2>More ${esc(g.title)} topics</h2>${list(g.topics.filter((x) => x.id !== t.id).map((x) => [`/placements/${g.id}/${x.id}`, x.title]))}`,
        jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], [g.title, `/placements/${g.id}`], [data.title, `/placements/${g.id}/${t.id}`]])],
      });
    }
  }
  write('/placements/companies', {
    title: `Company-wise Placement Preparation ${YEAR}: TCS, Infosys, Wipro, Accenture | OU All In One`,
    description: 'Test patterns, tips, previous year questions, coding practice and free mock tests for TCS NQT, Infosys (including InfyTQ and SP / DSE), Wipro Elite NTH, Cognizant GenC, Accenture, Capgemini, HCLTech, Deloitte, Tech Mahindra and LTIMindtree.',
    h1: 'Company-wise placement preparation',
    priority: 0.8,
    body: list(idx.companies.map((c) => [`/placements/companies/${c.id}`, `${c.name} preparation`, c.full])),
    jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies']])],
  });
  for (const c of idx.companies) {
    const rows = c.pattern.map((p) => `<tr><td>${esc(p.title)}</td><td>${p.questions}</td><td>${p.minutes} min</td></tr>`).join('');
    const coding = list(c.coding.map((k) => idx.coding.find((p) => p.id === k)).filter(Boolean).map((p) => [`/placements/coding/${p.id}`, p.title, `${p.level} · ${p.topic}`]));
    const r = c.codingRound;
    const paperRows = (kind) => list((idx.codingPapers ?? []).filter((x) => r.papers.includes(x.id) && x.kind === kind).map((x) => [`/placements/coding/papers/${x.id}`, x.title, `${x.levels.length} problems · ${dur(x.minutes)}`]));
    const round = r ? `<h2 id="sp-dse">${esc(r.title)}</h2><p>${esc(r.about)}</p><table class="pattern"><thead><tr><th>Problem</th><th>Suggested time</th><th>Marks</th></tr></thead><tbody>${r.pattern.map(([t, , time, m]) => `<tr><td>${esc(t)}</td><td>${esc(time)}</td><td>${m}</td></tr>`).join('')}</tbody></table><ul>${r.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul><h3>Reported papers by date</h3>${paperRows('reported')}<h3>Tips for the coding round</h3><ul>${r.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    write(`/placements/companies/${c.id}`, {
      title: `${c.name} Preparation ${YEAR}: Test Pattern, ${c.asked || c.coding.length ? 'Previous Year Questions, ' : ''}Free Mock Tests`,
      description: `${c.full}: test pattern (${c.pattern.map((p) => p.title).join(', ')}), tips, previously asked coding questions and ${c.mockGroups ? c.mockGroups.reduce((a, g) => a + (g.mocks ?? g.papers).length, 0) : c.mocks.length} free mock tests.`,
      h1: `${c.name} preparation`,
      intro: c.about,
      priority: 0.8,
      body: `${c.asked ? `<p><a href="/placements/asked/${c.id}">${esc(c.name)} previous year questions with solutions (${c.asked})</a></p>` : ''}${c.roles ? `<h2>${esc(c.name)} jobs, tests and salaries</h2><table class="pattern"><thead><tr><th>Job</th><th>Reported pay (CTC)</th><th>Test</th></tr></thead><tbody>${c.roles.map((r) => `<tr><td>${esc(r.role)}</td><td>${esc(r.pay)}${r.payNote ? ` (${esc(r.payNote)})` : ''}</td><td>${esc(r.test)} ${esc(r.after)}</td></tr>`).join('')}</tbody></table>${c.rolesNote ? `<p>${esc(c.rolesNote)}</p>` : ''}` : ''}<h2>Test pattern</h2><table class="pattern"><thead><tr><th>Section</th><th>Questions</th><th>Time</th></tr></thead><tbody>${rows}</tbody></table>${c.extra ? `<p>${esc(c.extra)}</p>` : ''}${c.written ? `<p><a href="/placements/written">${esc(c.written)} practice</a> (the written part of the test, timed, with sample answers)</p>` : ''}${round}${c.focus ? `<h2>Topics to focus on</h2>${list(c.focus.map(([to, label]) => [to.startsWith('/') ? to : `/placements/${to}`, label]))}` : ''}<h2>Tips</h2><ul>${c.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${c.guide ? `${c.guide.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((x) => `<p>${esc(x)}</p>`).join('')}`).join('')}<h2>Read next</h2>${list(READ_NEXT)}` : ''}<h2>Mock tests</h2>${c.mockGroups ? c.mockGroups.map((g) => `<h3>${esc(g.title)}</h3><p>${esc(g.note)}</p>${g.pattern ? `<table class="pattern"><thead><tr><th>Section</th><th>Questions</th><th>Time</th></tr></thead><tbody>${g.pattern.map((p) => `<tr><td>${esc(p.title)}</td><td>${p.questions}</td><td>${p.minutes} min</td></tr>`).join('')}</tbody></table>` : ''}${g.extra ? `<p>${esc(g.extra)}</p>` : ''}${g.tips ? `<ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${g.focus ? list(g.focus.map(([to, label]) => [to.startsWith('/') ? to : `/placements/${to}`, label])) : ''}${g.mocks ? mockList(g.mocks) : ''}${g.papers ? list(g.papers.map((id) => idx.codingPapers.find((x) => x.id === id)).filter(Boolean).map((x) => [`/placements/coding/papers/${x.id}`, x.title, `${x.levels.length} problems · ${dur(x.minutes)}`])) : ''}`).join('') : mockList(c.mocks)}<h2>Previously asked coding questions</h2>${coding}<p><a href="/placements/coding">All coding practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`]])],
    });
    // Company sub-pages (practice hubs, practice sections, coding lists, mock lists, Infosys test pages)
    // are short lists of links to the topic, coding and mock pages, repeating the company page. They stay
    // for students but are kept out of Google and the sitemap, so the indexed site is not padded with
    // thin pages (AdSense "low value content"). The company page itself and the pages it links to stay indexed.
    // The company's practice page: its test's sections, each topic with its practice page and timed test.
    if (c.outline) {
      const topics = new Set(c.outline.flatMap((s) => s.topics.map((t) => t.id))).size;
      // A multi-test company has no combined practice page (the site sends it to the company page): each test has its own below.
      if (!c.tests) write(`/placements/companies/${c.id}/practice`, {
        index: COMPANY_SUBPAGES_INDEXED,
        title: `${c.name} Practice Questions by Topic ${YEAR}: ${c.outline.map((s) => s.title.split(':')[0]).join(', ')} | OU All In One`,
        description: `${c.name} practice, section by section: ${topics} topics with worked answers and a timed test for each${c.asked ? `, plus ${c.asked} previously asked questions` : ''}${c.coding.length ? ` and ${c.coding.length} coding problems` : ''}.`,
        h1: `${c.name} practice`,
        intro: `Every topic of the ${c.name} test, section by section. Practise each topic with worked answers, then take its timed test.`,
        priority: 0.7,
        body: (c.tests ?? [{ outline: c.outline, coding: c.coding, codingWhere: c.codingWhere }]).map((t) => {
          const base = `/placements/companies/${c.id}/practice${c.tests ? `/${t.id}` : ''}`;
          const items = t.outline.map((s) => [`${base}/${practiceSlug(s.title)}`, s.title, `${s.topics.length} topics${s.asked ? `, ${s.asked} previously asked` : ''}`]);
          if (t.coding.length) items.push([`${base}/coding`, 'Coding', `${t.coding.length} problems`]);
          return `${c.tests ? `<h2>${esc(t.title)}</h2><p>${esc(t.who)}</p>` : `${t.outline.some((x) => x.topics.some((y) => y.set)) ? '<p>Each topic has a short set of questions picked for the test, with worked answers, and a timed test. Every question on the same topics is on the Aptitude, Reasoning and Verbal pages.</p>' : ''}<h2>Sections</h2>`}${list(items)}${t.coding.length ? '' : `<p>${esc(t.codingWhere)}</p>`}`;
        }).join('') + `<p><a href="/placements/companies/${c.id}">${esc(c.name)} mock tests, test pattern, jobs and tips</a></p>`,
        jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], ['Practice', `/placements/companies/${c.id}/practice`]])],
      });
      // One page per section of each test (and one for its coding problems).
      for (const t of c.tests ?? [{ outline: c.outline, coding: c.coding, codingWhere: c.codingWhere }]) {
        const base = `/placements/companies/${c.id}/practice${c.tests ? `/${t.id}` : ''}`;
        const name = c.tests ? `${c.name} ${t.short}` : c.name;
        // A multi-test company: each test's own practice page, listing its sections.
        if (c.tests && t.outline.length) {
          const items = t.outline.map((s) => [`${base}/${practiceSlug(s.title)}`, s.title, `${s.topics.length} topics${s.asked ? `, ${s.asked} previously asked` : ''}`]);
          if (t.coding.length) items.push([`${base}/coding`, 'Coding', `${t.coding.length} problems`]);
          write(base, {
            index: COMPANY_SUBPAGES_INDEXED,
            title: `${name} Practice Questions ${YEAR}: Section by Section | OU All In One`,
            description: `${name} practice: ${t.outline.map((s) => s.title).join(', ')}${t.coding.length ? `${t.outline.length ? ' and ' : ''}${t.coding.length} coding problems` : ''}, with worked answers.`,
            h1: `${name} practice`,
            intro: t.who,
            priority: 0.7,
            body: `${list(items)}${t.coding.length ? '' : `<p>${esc(t.codingWhere)}</p>`}<p><a href="/placements/companies/${c.id}/${t.id}">${esc(name)} mock tests</a></p>`,
            jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], [`${t.short} practice`, base]])],
          });
        }
        const home = c.tests ? (t.outline.length ? base : `/placements/companies/${c.id}`) : `/placements/companies/${c.id}/practice`;
        for (const s of t.outline) {
          write(`${base}/${practiceSlug(s.title)}`, {
            index: COMPANY_SUBPAGES_INDEXED,
            title: `${name} ${s.title} Practice Questions ${YEAR} | OU All In One`,
            description: `${name} ${s.title}: ${s.topics.map((x) => x.title).join(', ')}. Practice questions with worked answers and a timed test per topic${s.asked ? `, plus ${s.asked} previously asked questions` : ''}.`,
            h1: `${name}: ${s.title}`,
            intro: `${s.topics.length} topics of the ${name} test. Practise each one with worked answers, then take its timed test.`,
            priority: 0.6,
            body: `${s.asked ? `<p><a href="/placements/asked/${c.id}">Previously asked in ${esc(c.name)}: ${s.asked} questions</a></p>` : ''}${list(s.topics.map((x) => [`/placements/${x.g}/${x.id}`, `${x.title} questions`, `${x.set?.length ?? x.count} questions with answers`]))}<p><a href="${home}">All ${esc(name)} practice sections</a></p>`,
            jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], [c.tests ? `${t.short} practice` : 'Practice', home], [s.title, `${base}/${practiceSlug(s.title)}`]])],
          });
        }
        if (t.coding.length) {
          write(`${base}/coding`, {
            index: COMPANY_SUBPAGES_INDEXED,
            title: `${name}${/coding$/i.test(name) ? '' : ' Coding'} Questions ${YEAR}: Previously Asked Problems | OU All In One`,
            description: `${t.coding.length} ${name} coding problems candidates reported, with examples, hints and an online editor.`,
            h1: `${name}${/coding$/i.test(name) ? '' : ' coding'} problems`,
            intro: t.codingWhere + (c.codingMore ? ` ${c.codingMore}` : ''),
            priority: 0.6,
            body: `${list(t.coding.map((k) => idx.coding.find((p) => p.id === k)).filter(Boolean).map((p) => [`/placements/coding/${p.id}`, p.title, `${p.level} · ${p.topic}`]))}<p><a href="${home}">All ${esc(name)} practice sections</a></p>`,
            jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], [c.tests ? `${t.short} practice` : 'Practice', home], ['Coding', `${base}/coding`]])],
          });
        }
      }
    }
    // The company's full mock tests on their own page (a multi-test company lists its tests instead).
    if (!c.tests) {
      write(`/placements/companies/${c.id}/mocks`, {
        index: COMPANY_SUBPAGES_INDEXED,
        title: `${c.name} Mock Tests ${YEAR}: Free Timed Tests in the Real Pattern | OU All In One`,
        description: `${c.mocks.length} free timed ${c.name} mock tests: ${c.mocks[0].questions} questions in ${c.mocks[0].minutes} minutes, in the reported pattern, with your score and answers at the end.`,
        h1: `${c.name} mock tests`,
        intro: `Free, timed, and built on the reported ${c.name} pattern: ${c.mocks[0].questions} questions in ${c.mocks[0].minutes} minutes.`,
        priority: 0.7,
        body: `${mockList(c.mocks)}${c.outline ? `<p><a href="/placements/companies/${c.id}/practice">${esc(c.name)} practice, topic by topic</a></p>` : ''}<p><a href="/placements/companies/${c.id}">${esc(c.name)} test pattern, jobs and tips</a></p>`,
        jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], ['Mock tests', `/placements/companies/${c.id}/mocks`]])],
      });
    }
    // Companies with several tests (Infosys): one page per test with its pattern and mock tests.
    for (const t of c.tests ?? []) {
      const name = t.title.replace(/ \(.*\)$/, '');
      const g = c.mockGroups?.find((x) => x.id === t.id);
      const papers = t.id === 'sp-dse' ? (idx.codingPapers ?? []).filter((x) => x.company === c.id && x.kind === 'mock' && !x.unlisted) : [];
      const mocks = g?.mocks?.length ? mockList(g.mocks) : list(papers.map((x) => [`/placements/coding/papers/${x.id}`, x.title, `${x.levels.length} problems · ${dur(x.minutes)}`]));
      write(`/placements/companies/${c.id}/${t.id}`, {
        index: COMPANY_SUBPAGES_INDEXED,
        title: `${c.name} ${name} ${YEAR}: Pattern and Mock Tests | OU All In One`,
        description: `${c.name} ${name}: ${t.who} Pattern, tips and timed mock tests.`,
        h1: name,
        intro: t.who,
        priority: 0.7,
        body: `<h2>Mock tests</h2>${mocks}<p><a href="/placements/companies/${c.id}/practice/${t.id}${t.outline.length ? '' : '/coding'}">Practise for the ${esc(name)} first</a></p><h2>Other ${esc(c.name)} tests</h2>${list(c.tests.filter((o) => o.id !== t.id).map((o) => [`/placements/companies/${c.id}/${o.id}`, o.title, o.who]))}`,
        jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], [name, `/placements/companies/${c.id}/${t.id}`]])],
      });
    }
  }
  // Coding practice: the list and one page per problem (statement and samples, so they can be found in search).
  const cname = (id) => idx.companies.find((x) => x.id === id)?.name ?? id;
  const askedText = (asked) => asked.map((a) => `${cname(a.company)}${a.when ? ` (${a.when})` : ''}`).join(', ');
  write('/placements/coding', {
    title: 'Previous Year Coding Questions: TCS, Infosys, Wipro, Accenture (with Hints) | OU All In One',
    description: `${idx.coding.length} coding questions reported from TCS NQT, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Deloitte, Tech Mahindra and LTIMindtree coding rounds, with examples and hints.`,
    h1: 'Previous year coding questions',
    intro: 'Coding problems candidates reported from company coding rounds (memory-based), written up with our own examples and hints. Write and run your code in Python or JavaScript on every problem page.',
    priority: 0.8,
    body: `${idx.codingPapers?.length ? `<h2>Timed coding papers</h2>${list(idx.codingPapers.filter((x) => x.kind === 'mock' && !x.unlisted).map((x) => [`/placements/coding/papers/${x.id}`, x.title, `${x.levels.length} problems · ${dur(x.minutes)}`]))}<h2>All problems</h2>` : ''}${list(idx.coding.map((p) => [`/placements/coding/${p.id}`, p.title, `${p.level} · ${p.topic}${p.asked.length ? ` · ${askedText(p.asked)}` : ''}`]))}`,
    jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Coding practice', '/placements/coding']])],
  });
  // A mock that reuses most of a reported paper's problems repeats that page's text: keep it for students, out of Google.
  const reportedProblems = new Set((idx.codingPapers ?? []).filter((x) => x.kind === 'reported').flatMap((x) => P(`coding-papers/${x.id}.json`).problems.map((q) => q.id)));
  for (const x of idx.codingPapers ?? []) {
    const paper = P(`coding-papers/${x.id}.json`);
    const co = cname(paper.company);
    const repeatsReported = paper.kind === 'mock' && paper.problems.filter((q) => reportedProblems.has(q.id)).length * 2 > paper.problems.length;
    write(`/placements/coding/papers/${x.id}`, {
      index: !repeatsReported,
      title: `${paper.title}: Questions${paper.kind === 'mock' ? '' : ' Asked'} | OU All In One`,
      description: `${paper.title}: ${paper.problems.map((q) => q.title).join(', ')}. ${paper.problems.length} problems in ${dur(paper.minutes)}, with examples and hints. Free timed practice.`,
      h1: paper.title,
      intro: paper.note,
      priority: 0.7,
      body: `<p>${paper.problems.length} problems, ${dur(paper.minutes)}, marks ${paper.marks.join(' / ')}.</p>${paper.problems.map((q, i) => `<h2>Problem ${i + 1}: ${esc(q.title)} (${q.level}, ${paper.marks[i]} marks)</h2><p>${esc(q.statement)}</p><p><b>Input:</b> ${esc(q.input)}</p><p><b>Output:</b> ${esc(q.output)}</p><p><b>Constraints:</b> ${esc(q.constraints)}</p><pre class="code"><code>Input:\n${esc(q.samples[0].in)}\n\nOutput:\n${esc(q.samples[0].out)}</code></pre><p><a href="/placements/coding/${q.id}">More examples and a hint</a></p>`).join('')}<p>${idx.companies.some((c) => c.id === paper.company) ? `<a href="/placements/companies/${paper.company}">${esc(co)} test pattern and mock tests</a> · ` : ''}<a href="/placements/coding">All coding practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Coding practice', '/placements/coding'], [paper.title, `/placements/coding/papers/${x.id}`]])],
    });
  }
  for (const { id } of idx.coding) {
    const p = P(`coding/${id}.json`);
    const where = p.asked.length ? ` asked in ${[...new Set(p.asked.map((a) => cname(a.company)))].slice(0, 2).join(' and ')} coding round` : ' coding question';
    write(`/placements/coding/${id}`, {
      title: `${p.title}:${where} | OU All In One`,
      description: `${p.statement} ${p.asked.length ? `Reported in ${askedText(p.asked)}.` : ''} Examples, constraints and a hint.`.trim(),
      h1: p.title,
      intro: p.statement,
      priority: 0.6,
      body: `${p.asked.length ? `<p>Reported in: ${esc(askedText(p.asked))} (memory-based)</p>` : ''}<h2>Input</h2><p>${esc(p.input)}</p><h2>Output</h2><p>${esc(p.output)}</p><h2>Constraints</h2><p>${esc(p.constraints)}</p>${p.samples.map((s, i) => `<h2>Example ${i + 1}</h2><pre class="code"><code>Input:\n${esc(s.in)}\n\nOutput:\n${esc(s.out)}</code></pre>`).join('')}<p><b>Hint:</b> ${esc(p.hint)}</p>${p.video ? `<p><a href="https://www.youtube.com/watch?v=${p.video}">Video walkthrough on YouTube</a></p>` : ''}<p><a href="${TELEGRAM}">Looking for a job? Join our Telegram: job offers, referrals, interview tips and tricks</a> · <a href="${YOUTUBE_NQT}">TCS NQT 2027 preparation on YouTube</a></p><p><a href="/placements/coding">All coding practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Coding practice', '/placements/coding'], [p.title, `/placements/coding/${id}`]])],
    });
  }
  // Interviews: hub, one page per company experience and one per subject (answers in the HTML, plus FAQ data).
  if (idx.interviews) {
    write('/placements/interviews', {
      title: 'Interview Experiences and Interview Questions for Freshers: TCS, Infosys, Wipro, Accenture | OU All In One',
      faq: FAQ.interviews,
      description: `What ${idx.interviews.companies.length} companies asked freshers in recent interviews, and ${idx.interviews.subjects.reduce((a, s) => a + s.count, 0)} interview questions with answers on HR, OOP, C, C++, Java, Python, DSA, DBMS, SQL, OS, networks and Gen AI.`,
      h1: 'Interview experiences and questions',
      intro: 'Company interview experiences (rounds, technical and HR questions candidates reported) and answered interview questions by subject.',
      priority: 0.8,
      body: `<h2>Company interview experiences</h2>${list(idx.interviews.companies.map((iv) => [`/placements/interviews/${iv.company}`, `${cname(iv.company)} interview experience`, `${iv.technical + iv.hr} reported questions`]))}<h2>Interview questions by subject</h2>${list(idx.interviews.subjects.map((s) => [`/placements/interview-questions/${s.id}`, `${s.title} interview questions`, `${s.count} questions`]))}`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Interviews', '/placements/interviews']])],
    });
    for (const { company } of idx.interviews.companies) {
      const iv = P(`interviews/company/${company}.json`);
      const name = cname(company);
      const qList = (items) => `<ul>${items.map((t) => `<li>${esc(t.text)}${t.code ? ` <a href="/placements/coding/${t.code}">(coding problem)</a>` : t.qid ? ` <a href="/placements/interview-questions/${t.subject}#${t.qid.split('/')[1]}">(answer)</a>` : ''}</li>`).join('')}</ul>`;
      write(`/placements/interviews/${company}`, {
        title: `${name} Interview Experience: Interview Questions Asked to Freshers (Technical and HR)`,
        description: `${name} interview rounds and the technical and HR questions candidates reported in recent interviews, with answers and tips. ${iv.summary}`.slice(0, 300),
        h1: `${name} interview experience and questions`,
        intro: iv.summary,
        priority: 0.8,
        body: `<h2>Selection process</h2><ol>${iv.rounds.map((r) => `<li><b>${esc(r.title)}</b>: ${esc(r.what)}</li>`).join('')}</ol><h2>Technical questions candidates reported</h2>${qList(iv.technical)}<h2>HR and managerial questions</h2>${qList(iv.hr)}<h2>Tips</h2><ul>${iv.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><h2>Reported experiences</h2>${iv.reports.map((r) => `<h3>${esc(r.label)}</h3><p>${esc(r.text)}</p>`).join('')}<p><a href="/placements/companies/${company}">${esc(name)} test pattern and mock tests</a></p>`,
        jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Interviews', '/placements/interviews'], [name, `/placements/interviews/${company}`]])],
      });
    }
    for (const { id } of idx.interviews.subjects) {
      const sub = P(`interviews/subject/${id}.json`);
      write(`/placements/interview-questions/${id}`, {
        title: `${sub.title} Interview Questions and Answers for Freshers | OU All In One`,
        description: `${sub.qs.length} ${sub.title} interview questions with short answers for placements. ${sub.blurb}`,
        h1: `${sub.title} interview questions`,
        intro: sub.blurb,
        priority: 0.7,
        body: sub.qs.map((q, i) => `<h3 id="${q.id.split('/')[1]}">${i + 1}. ${esc(q.q)}</h3><p>${esc(q.a)}</p>${q.asked.length ? `<p class="muted">Asked in: ${esc(q.asked.map(cname).join(', '))}</p>` : ''}`).join('') + `<p><a href="/placements/interviews">All interview preparation</a></p>`,
        jsonld: [
          crumbs([['Home', '/'], ['Placements', '/placements'], ['Interviews', '/placements/interviews'], [sub.title, `/placements/interview-questions/${id}`]]),
          { '@type': 'FAQPage', mainEntity: sub.qs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) },
        ],
      });
    }
  }
  for (const c of idx.companies.filter((x) => x.asked)) {
    const data = P(`t/asked/${c.id}.json`);
    write(`/placements/asked/${c.id}`, {
      title: `${c.name} Previous Year Questions with Solutions (Memory-Based) | OU All In One`,
      description: `${data.questions.length} ${c.name} previous year questions reported by candidates from recent tests (memory-based), with answers and step-by-step solutions. Free.`,
      h1: `${c.name} previous year questions with solutions`,
      intro: data.desc,
      priority: 0.8,
      body: data.questions.map((q, i) => qHtml(q, i + 1)).join('') + `<p><a href="/placements/companies/${c.id}">${esc(c.name)} test pattern and mock tests</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], ['Previously asked', `/placements/asked/${c.id}`]])],
    });
  }
  for (const c of idx.companies.filter((x) => x.practice)) {
    const data = P(`t/practice/${c.id}.json`);
    write(`/placements/practice/${c.id}`, {
      title: `${c.name} Practice Questions with Answers | OU All In One`,
      description: `${data.questions.length} practice questions with answers for ${c.name} placement preparation: aptitude, reasoning, verbal and technical.`,
      h1: `${c.name} practice set`,
      intro: data.desc,
      priority: 0.6,
      body: data.questions.slice(0, 100).map((q, i) => qHtml(q, i + 1)).join('') + `<p><a href="/placements/companies/${c.id}">${esc(c.name)} test pattern and mock tests</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Companies', '/placements/companies'], [c.name, `/placements/companies/${c.id}`], ['Practice set', `/placements/practice/${c.id}`]])],
    });
  }
  // Written verbal practice (TCS NQT passage recall and email writing): tasks, key points and sample emails in the HTML.
  if (idx.written) {
    const W = P('written.json');
    write('/placements/written', {
      title: 'Passage Recall, Email and Essay Writing Practice for TCS NQT and Infosys | OU All In One',
      description: `Timed practice for the written tasks in company tests: ${W.recall.passages.length} TCS NQT passage recall tasks, ${W.email.tasks.length} email writing tasks and ${W.essay.tasks.length} essay topics (Infosys English Writing), with key points and sample answers.`,
      h1: 'Written practice',
      intro: 'The written tasks in company tests, with the same timers: passage recall and email writing for TCS NQT, and the short essay or email in Infosys English Writing.',
      priority: 0.8,
      body: `<p>In the 2026 TCS NQT, the verbal section is reported to have 20 sentence completion questions, 4 passage recall tasks and 1 email, in 26 minutes. Infosys has an English Writing section: one short essay or formal email in 10 minutes.</p>${list([['/placements/written/passage-recall', 'Passage recall practice (TCS NQT)', `${W.recall.passages.length} passages`], ['/placements/written/email-writing', 'Email writing practice (TCS NQT and Infosys)', `${W.email.tasks.length} tasks with sample answers`], ['/placements/written/essay-writing', 'Essay writing practice (Wipro and Infosys)', `${W.essay.tasks.length} topics with sample essays`], ['/placements/written/speaking', 'Spoken English practice (Accenture communication assessment)'], ['/placements/verbal/sentence-completion', 'Sentence completion questions'], ['/placements/companies/tcs-nqt', 'TCS NQT test pattern and mock tests'], ['/placements/companies/infosys', 'Infosys test pattern and mock tests']])}`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Written practice', '/placements/written']])],
    });
    write('/placements/written/passage-recall', {
      title: 'TCS NQT Passage Recall Practice: Read 30 Seconds, Write 90 Seconds | OU All In One',
      description: `${W.recall.passages.length} passage recall tasks in the TCS NQT style. Read each passage for ${W.recall.readSeconds} seconds, write it from memory in ${W.recall.writeSeconds} seconds, then check the key points.`,
      h1: 'Passage recall practice',
      intro: `Read a passage for ${W.recall.readSeconds} seconds. It then disappears, and you have ${W.recall.writeSeconds} seconds to write it in your own words.`,
      priority: 0.7,
      body: `<h2>How to do well</h2><ul><li>While reading, find the main idea first, then three or four supporting facts.</li><li>Write in your own words; you do not need the exact sentences.</li><li>Keep the order of ideas the same as the passage.</li><li>Write full, simple sentences and leave a few seconds to check them.</li></ul>${W.recall.passages.map((x) => `<h2>${esc(x.title)}</h2><p>${esc(x.text)}</p><p><b>Key points:</b></p><ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>`).join('')}<p><a href="/placements/written">All written practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Written practice', '/placements/written'], ['Passage recall', '/placements/written/passage-recall']])],
    });
    write('/placements/written/email-writing', {
      title: 'Email Writing Practice for TCS NQT and Infosys, with Sample Answers | OU All In One',
      description: `${W.email.tasks.length} formal email writing tasks for TCS NQT and Infosys, each with the points to include, a checklist and a sample answer. Write at least ${W.email.minWords} words in ${W.email.minutes} minutes (TCS NQT) or 10 minutes (Infosys).`,
      h1: 'Email writing practice',
      intro: `Write a formal email of at least ${W.email.minWords} words in ${W.email.minutes} minutes, then compare it with the checklist and a sample answer.`,
      priority: 0.7,
      body: `<h2>What every email needs</h2><ul>${W.email.checklist.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${W.email.tasks.map((t) => `<h2>${esc(t.title)}</h2><p>${esc(t.situation)}</p><p><b>Include:</b></p><ul>${t.include.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><details><summary>Sample answer</summary><pre class="written-answer sample">${esc(t.sample)}</pre></details>`).join('')}<p><a href="/placements/written">All written practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Written practice', '/placements/written'], ['Email writing', '/placements/written/email-writing']])],
    });
    const SP = W.speaking;
    write('/placements/written/speaking', {
      title: 'Spoken English Practice for the Accenture Communication Assessment | OU All In One',
      description: 'Practise the spoken English test used by Accenture and other companies: read aloud, listen and repeat, sentence builds, story retelling and open questions. Record yourself and play it back; nothing is uploaded.',
      h1: 'Spoken English practice',
      intro: 'For Accenture\'s communication assessment and other AI-graded speaking tests. The page reads prompts aloud; you record yourself and play it back. Recordings stay on your device.',
      priority: 0.7,
      body: `<h2>How the test is scored</h2><p>Automated speaking tests listen for pronunciation, fluency (a steady pace without long pauses) and correct, complete sentences. Speak clearly rather than fast, and use headphones in a quiet room.</p><h2>Read aloud</h2><ul>${SP.readAloud.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h2>Listen and repeat</h2><p>You hear a sentence once and say it back exactly.</p><h2>Sentence builds</h2><p>You hear three phrases in a jumbled order and say them as one sentence.</p><ul>${SP.builds.map(([parts, ans]) => `<li>${esc(parts.join(' / '))} → ${esc(ans)}</li>`).join('')}</ul><h2>Story retelling</h2>${SP.stories.map((s) => `<p>${esc(s.text)}</p>`).join('')}<h2>Open questions</h2><ul>${SP.questions.map((x) => `<li>${esc(x.q)} <span class="muted">${esc(x.tip)}</span></li>`).join('')}</ul><p><a href="/placements/written">All written practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Written practice', '/placements/written'], ['Spoken English', '/placements/written/speaking']])],
    });
    write('/placements/written/essay-writing', {
      title: 'Essay Writing Practice for Wipro and Infosys (with Sample Essays) | OU All In One',
      description: `${W.essay.tasks.length} essay topics for the Wipro Written Communication Test (20 minutes, 200–400 words), Infosys English Writing (10 minutes) and other company tests, each with an outline and a sample essay.`,
      h1: 'Essay writing practice',
      intro: `Write a short essay of at least ${W.essay.minWords} words in ${W.essay.minutes} minutes, then compare it with the checklist and a sample essay.`,
      priority: 0.7,
      body: `<h2>What a good short essay needs</h2><ul>${W.essay.checklist.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${W.essay.tasks.map((t) => `<h2>${esc(t.title)}</h2><p><b>A possible outline:</b></p><ul>${t.outline.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><details><summary>Sample essay</summary><pre class="written-answer sample">${esc(t.sample)}</pre></details>`).join('')}<p><a href="/placements/written">All written practice</a></p>`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], ['Written practice', '/placements/written'], ['Essay writing', '/placements/written/essay-writing']])],
    });
  }
  const allMocks = [...new Map([...groups, ...idx.companies].flatMap((x) => [...x.mocks, ...(x.mockGroups ?? []).flatMap((g) => g.mocks ?? [])]).map((m) => [m.id, m])).values()];
  for (const m of allMocks) {
    write(`/placements/mock/${m.id}`, {
      index: false, // a start screen for a timed test: nothing to read until the test begins
      title: `${m.title}: Free Online Test ${YEAR} (${m.questions} Questions) | OU All In One`,
      jsonld: [crumbs([['Home', '/'], ['Placements', '/placements'], [m.title, `/placements/mock/${m.id}`]])],
      description: `Free timed online mock test: ${m.questions} questions in ${m.minutes} minutes (${m.sections.map((s) => s.title).join(', ')}). Instant score with answers and explanations.`,
      h1: m.title,
      intro: `${m.questions} questions · ${m.minutes} minutes`,
      priority: 0.6,
      body: `<table class="pattern"><thead><tr><th>Section</th><th>Questions</th><th>Time</th></tr></thead><tbody>${m.sections.map((s) => `<tr><td>${esc(s.title)}</td><td>${s.questions}</td><td>${s.minutes} min</td></tr>`).join('')}</tbody></table>`,
    });
  }
}

// A guide link to a page that does not exist stops the build (a renamed topic, a typo).
{
  const broken = [...guideLinks].filter((h) => h.startsWith('/') && !written.has(h));
  if (broken.length) throw new Error(`Guides link to pages that do not exist: ${broken.join(', ')}`);
}

// Links inside the pre-rendered HTML to our own pages get the trailing slash too, so a crawler
// following them lands on the page itself instead of a 301 first. (Visitors navigate inside the app,
// which works with or without the slash.)
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const fixed = html.replace(/href="(\/[^"?#.]*?)([?#][^"]*)?"/g, (m, p, rest = '') => (p !== '/' && !p.endsWith('/') && written.has(p) ? `href="${p}/${rest}"` : m));
  if (fixed !== html) writeFileSync(f, fixed);
}

// ---------- sitemap and robots ----------
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`,
);
// Only pages written in this build are kept, so removed pages drop out of the file.
writeFileSync(DATES_FILE, `${JSON.stringify(Object.fromEntries(Object.entries(newDates).sort(([a], [b]) => a.localeCompare(b))), null, 0).replace(/\],"/g, '],\n"')}\n`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /view/\nDisallow: /folder/\nDisallow: /search\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`);
const rs = readStats();
// llms.txt: a plain-text map of the site for AI assistants and answer engines (a convention, not a Google ranking signal).
writeFileSync(
  join(DIST, 'llms.txt'),
  `# OU All In One

> Free website and app for Osmania University (OU) students: previous year question papers, notes, lab manuals and placement preparation. Independent student project, not affiliated with Osmania University. No sign-up.

## Question papers (PDF, newest first)
${COURSES.filter((c) => data[`papers:${c.id}`].length).map((c) => `- [OU ${c.title} question papers](${SITE}/papers/${c.id}): ${c.long}, ${data[`papers:${c.id}`].reduce((x, g) => x + g.items.length, 0)} papers`).join('\n')}

## Notes
${COURSES.filter((c) => data[`notes:${c.id}`].length).map((c) => `- [OU ${c.title} notes](${SITE}/notes/${c.id}): ${data[`notes:${c.id}`].length} subjects`).join('\n')}

## More
- [Lab manuals](${SITE}/labs)
- [Placement preparation: company-wise questions and mock tests](${SITE}/placements)
- [Guides](${SITE}/guides)
- [About](${SITE}/about)
- [Sitemap](${SITE}/sitemap.xml)
`,
);
console.log(`prerendered ${urls.length + skipped} pages (${skipped} noindex, not in the sitemap), sitemap.xml and robots.txt (Firestore: ${rs.fresh} collections read, ~${rs.reads} reads; ${rs.cached} from the local cache)`);
