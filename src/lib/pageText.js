/**
 * Words shown on subject, About and Contact pages. Used by the site (React) and by the pre-render
 * script, so visitors and search engines read the same text. No imports here: the build script
 * loads this file directly.
 *
 * Everything said about a subject comes from its own files (exam sessions, paper codes, counts and
 * what else the site has for it). Nothing is guessed, so no syllabus or marks claims.
 */

const yearOf = (s) => Number(String(s).match(/\b(?:19|20)\d{2}\b/)?.[0] ?? 0);
const joinList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** Course names as written in page text (same as scripts/prerender.mjs). */
export const COURSE_LONG = { engineering: 'B.E. (Engineering)', pharmacy: 'B.Pharmacy', bba: 'BBA', law: 'Law (LL.B / BA LLB)', other: 'other courses' };

/** Subject pages with one file or none are kept out of Google (they are a single link). Set to 0 to index every subject page. */
export const THIN_SUBJECT_MAX = 1;

/**
 * Paragraphs for a subject page.
 * @param {{section:'papers'|'notes', title:string, courseLong:string, sessions?:string[], codes?:string[], files:number}} s
 */
export function subjectSummary({ section, title, courseLong, sessions = [], codes = [], files }) {
  const out = [];
  if (section === 'papers') {
    const years = [...new Set(sessions.map(yearOf).filter(Boolean))].sort((a, b) => a - b);
    if (files > 1) {
      out.push(
        `${files} previous question papers for ${title}, a subject in Osmania University ${courseLong}${sessions.length ? `, from these exams: ${joinList(sessions)}` : ''}. The newest paper is listed first.`,
      );
      if (years.length > 1) out.push(`These papers cover ${years.length} exam years, ${years[0]} to ${years[years.length - 1]}. Solve the newest one with a timer first, then compare it with the older ones: a question that comes back across years is worth preparing well.`);
    } else if (files === 1) {
      out.push(`One previous question paper for ${title}, a subject in Osmania University ${courseLong}${sessions.length ? `, from the ${sessions[0]} exam` : ''}. More are added as students share them.`);
    }
    if (codes.length > 1) out.push(`OU prints a paper code on every question paper. The papers here carry the codes ${joinList(codes)}. The code changes from one exam to the next, so match the subject name as well as the code.`);
    else if (codes.length === 1) out.push(`OU prints a paper code on every question paper. This subject's paper carries the code ${codes[0]}. The code changes from one exam to the next, so match the subject name as well as the code.`);
  } else if (files > 1) {
    out.push(`${files} notes files for ${title}, a subject in Osmania University ${courseLong}. Each file opens as a PDF that you can read online or download.`);
  } else if (files === 1) {
    out.push(`Notes for ${title}, a subject in Osmania University ${courseLong}, as a PDF that you can read online or download.`);
  }
  return out;
}

const STOP = new Set(['and', 'of', 'the', 'for', 'in', 'to', 'with', 'lab', 'engineering', 'introduction', 'basic', 'basics', 'advanced', 'principles', 'elements', 'i', 'ii', 'iii', 'iv', 'sem', 'semester']);
const words = (t) => t.toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w));

/**
 * Up to `max` subjects close to this one: first those that share words in the name (Engineering
 * Mathematics 1 → Engineering Mathematics 2), then its neighbours in the A to Z list.
 * @param {{slug:string,title:string}[]} groups  every subject of the course, A to Z
 */
export function relatedSubjects(groups, slug, max = 8) {
  const i = groups.findIndex((g) => g.slug === slug);
  if (i < 0) return groups.slice(0, max);
  const mine = new Set(words(groups[i].title));
  const scored = groups
    .map((g, j) => ({ g, j, score: j === i ? -1 : words(g.title).filter((w) => mine.has(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || Math.abs(a.j - i) - Math.abs(b.j - i))
    .map((x) => x.g);
  const picked = scored.slice(0, max);
  for (let d = 1; picked.length < max && d < groups.length; d++) {
    for (const j of [i + d, i - d]) {
      const g = groups[j];
      if (g && picked.length < max && !picked.includes(g)) picked.push(g);
    }
  }
  return picked;
}

/** Lab manuals whose name shares a distinctive word with the subject (Data Structures → Data Structures Lab). */
export function matchingLabs(title, labs, max = 3) {
  const mine = words(title);
  if (!mine.length) return [];
  return labs.filter((l) => {
    const theirs = new Set(words(l.title));
    return mine.every((w) => theirs.has(w));
  }).slice(0, max);
}

/** The About page: [heading, paragraphs]. `papers` is the live count when known. */
export function aboutSections({ papers = 0, labs = 0 } = {}) {
  return [
    ['What OU All In One is', [
      'OU All In One is a free study website and mobile app for students of Osmania University (OU), Hyderabad, and its affiliated colleges. It puts previous question papers, notes, lab manuals and placement preparation in one place, so you do not have to hunt through WhatsApp groups and old drives the week before an exam.',
      'It began in 2020 as an Android app, built as an independent student project, and is still run by the same developer under the name TR Studios. Today it is this website plus an Android app and an iPhone app.',
    ]],
    ['What you will find here', [
      `Previous question papers${papers ? ` (${papers} so far)` : ''} for B.E. (Engineering), B.Pharmacy, BBA and Law, arranged by subject and exam, newest first. They are scans of papers given in OU exams, shared by students.`,
      'Notes for the same courses, mostly unit by unit, shared by students.',
      `Lab manuals${labs ? ` (${labs})` : ''} for B.E. lab courses. Each one is the PDF an OU-affiliated college published on its own website; we link to it and name the college.`,
      'Placement preparation written by us: aptitude, reasoning, verbal and technical questions with worked answers, timed mock tests built on each company’s reported test pattern, coding questions and interview questions with answers. It is for final-year students and freshers from any college, not only OU.',
      'SGPA and attendance calculators for the OU grading system.',
    ]],
    ['Where the content comes from', [
      'Question papers and notes come from students who send them in. Each file is named by subject, exam and paper code, and links that stop working are removed.',
      'Placement questions are our own work. Companies do not publish their test papers, so "previous year" company questions are memory-based: candidates described them after their tests, and we wrote the questions, answers and step-by-step solutions ourselves. Interview pages link the public write-ups they were summarised from.',
      'If something here is yours and you want it removed or credited, write to us and it will be handled quickly.',
    ]],
    ['What it costs', [
      'Nothing. There is no sign-up and no paid plan. The website shows ads to cover its costs; the mobile apps have none.',
    ]],
    ['Not affiliated with Osmania University', [
      'OU All In One is an independent student project. It is not run by, endorsed by or connected to Osmania University. For official notifications, timetables and results, use the university’s own website.',
    ]],
  ];
}

/** The Terms and disclaimer page: [heading, [paragraphs]]. */
export const TERMS_SECTIONS = [
  ['Who runs this site', [
    'OU All In One (ouallinone.com) is run by an independent developer (TR Studios). It is a study aid for Osmania University students and is not run by, endorsed by or connected to Osmania University or any of its colleges.',
  ]],
  ['Use of the site', [
    'You may read, download and share the papers, notes and practice material here for your own study. Do not sell them, and do not copy the site’s pages or the app’s content in bulk to publish elsewhere.',
    'Please do not try to break, overload or scrape the site, or upload anything harmful through it.',
  ]],
  ['Accuracy of content', [
    'Question papers, notes, lab manuals and placement questions come from students, colleges and our own work. We check what we can, but scans can be unclear, papers can be incomplete and answers can contain mistakes. Syllabus, exam pattern, dates and results change, so always confirm them on the university’s official website or with your college.',
    'Mock tests and coding problems are for practice. They are not copies of any company’s or university’s live exam, and doing well in them does not guarantee a result in the real one.',
  ]],
  ['Ownership and removal requests', [
    'Question papers and notes remain the property of their respective owners and are shared here for study. If you own something published here and want it removed, email us from an address that shows it is yours and include the link. Valid requests are acted on promptly.',
    'The guides, explanations, practice questions and design of this site are our own work. Please do not republish them as yours.',
  ]],
  ['Advertising and links', [
    'The site shows advertising to cover its costs, and uses analytics to see which pages are used. The privacy policy explains what this involves and how to opt out. Ads are provided by third parties, and we do not control or endorse what they advertise.',
    'Some pages link to other websites, such as college sites, YouTube or Telegram. Their content and policies are their own.',
  ]],
  ['No warranty', [
    'The site and app are provided as they are, with no promise that they will always be available or error free. To the extent the law allows, we are not responsible for any loss that comes from relying on them.',
  ]],
  ['Changes and contact', [
    'We may update these terms from time to time; the current version is always on this page. Questions can be sent to ouallinone@gmail.com.',
  ]],
];

/** The Contact page: [heading, paragraph] for each reason to write. */
export const CONTACT_REASONS = [
  ['Share papers or notes', 'Have a question paper or notes that are not on the site? Email the PDF or clear photos with the subject name and the exam month and year. It is added for everyone, free.'],
  ['Report a wrong or broken file', 'If a file does not open, is the wrong subject or is hard to read, send the link of the page and what is wrong.'],
  ['Copyright and removal requests', 'If you own something published here and want it taken down, email us from an address that shows it is yours and include the link. Valid requests are acted on promptly.'],
  ['Placement questions', 'Spotted a mistake in a question or an answer, or want a company or topic added? Tell us which page.'],
  ['Job and internship updates', 'New openings for freshers are posted on the Telegram channel, t.me/ouallinone.'],
];
