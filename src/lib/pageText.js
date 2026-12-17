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

/**
 * Subject pages with this many files or fewer are kept out of Google and the sitemap (noindex, follow),
 * even when they have a written overview: AdSense rejected the site for "low value content", and
 * hundreds of near-identical pages that are one or two PDF links were the main reason. They still
 * work for students. Set to 0 to index every subject page.
 */
export const THIN_SUBJECT_MAX = 2;

/**
 * Paragraphs for a subject page: only facts that differ from subject to subject (how many papers,
 * which years). General advice and explanations that would be the same on every page are left out:
 * AdSense asks for no long text repeated across pages ("low value content"), and the guides cover them.
 * @param {{section:'papers'|'notes', title:string, courseLong:string, sessions?:string[], codes?:string[], files:number}} s
 */
export function subjectSummary({ section, sessions = [], files }) {
  if (section !== 'papers' || files < 2) return [];
  const years = [...new Set(sessions.map(yearOf).filter(Boolean))].sort((a, b) => a - b);
  const span = years.length > 1 ? ` from ${years.length} exam years, ${years[0]} to ${years[years.length - 1]}` : years.length ? ` from ${years[0]}` : '';
  return [`${files} papers${span}, newest first.`];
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
      'It began in 2020 as this website, with an Android app the same year, built as an independent student project. It is still run by the same developer under the name TR Studios. Today it is this website plus an Android app and an iPhone app.',
    ]],
    ['Why I built it', [
      'Every semester, finding previous papers and good notes was a struggle, and placement guidance was hard to come by. In my fourth year I started putting it all in one place.',
      'That was 2020, the lockdown year when everyone was studying from home. The first Android app went live on Google Play the same year, and I wrote it by hand in Java, line by line. No AI involved, lol. By May 2022 it had passed 10,000 downloads.',
      'Then it went quiet. In May 2024 the app was taken down from Google Play over a missing Data safety form, and keeping it updated alongside work was harder than building it. I could not give it the time it needed, and it had never reached iPhone.',
      'In 2026 I rebuilt it from scratch for Android and iPhone: faster, easier to use, and with no tracking. This time I wanted to do it right. Thank you to every student who used it, shared a paper or sent a message. If you have something that could help others, send it my way.',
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
/** Written text under the SGPA and attendance calculators (/tools): worked examples and the rules behind the numbers. */
export const TOOLS_SECTIONS = [
  ['How SGPA is worked out', [
    'Each subject has credits and a grade. The grade is turned into grade points (O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, F = 0). Multiply the credits by the grade points for every subject, add those up, and divide by the total credits of the semester.',
    'Example: a 4-credit subject with A+ (9), a 3-credit subject with A (8), a 3-credit subject with B+ (7) and a 2-credit subject with O (10). That is 36 + 24 + 21 + 20 = 101 grade-point credits over 12 credits, so the SGPA is 101 ÷ 12 = 8.42.',
    'Credits matter as much as grades: one weak grade in a 4-credit subject pulls the SGPA down more than the same grade in a 2-credit lab. Use the calculator before results to see what a grade in each subject would do.',
  ]],
  ['From SGPA to CGPA', [
    'SGPA covers one semester. CGPA covers all the semesters so far and is worked out the same way: total of credits × grade points across every semester, divided by the total credits. It is not a simple average of the SGPAs unless every semester had the same credits. To check your CGPA, add all your subjects from every semester to the calculator.',
    'How a CGPA converts to a percentage, and what counts as a first class, is set by the university and can change, so check the latest rule on the university website or with your college before quoting a figure.',
  ]],
  ['How the attendance numbers work', [
    'Attendance is classes attended divided by classes held. The calculator uses the 75% line by default, because 75% attendance is the usual requirement to sit semester exams (a lower limit with condonation is possible, set by the university and your college). You can change the required percentage to match your own rule.',
    'Example, skipping: you have attended 45 of 50 classes. Staying at 75% means 45 ÷ 0.75 = 60 classes held in all, so you can miss 10 more classes. Example, catching up: you have attended 40 of 60 (66.7%). If you attend the next 20 in a row, you will have 60 of 80, which is exactly 75%.',
    'The numbers assume every future class counts the same. Check how your college counts labs, tutorials, medical leave and condoned days, because those can change the totals.',
  ]],
  ['Your numbers stay on your device', [
    'Both calculators run in your browser. The grades, credits and class counts you type are not sent anywhere or saved.',
  ]],
];

/** Written text for /notes: how to get the most out of the notes and where they come from. */
export const NOTES_SECTIONS = [
  ['How to use these notes', [
    'Open your course, choose the subject, and read or download the PDFs. Some notes are printed or typed and some are handwritten, and they are shared by students and teachers, so the style and depth differ from file to file. Treat them as study material to read alongside your syllabus and class notes, not as the official syllabus.',
    'A good routine is to read the syllabus unit first, read the notes for that unit, and then attempt the previous question papers for the same subject. Questions that come up again and again are the ones to learn thoroughly.',
  ]],
  ['Using notes with the other sections', [
    'Notes are best paired with the previous question papers: after a unit, look at how past papers asked about it. For subjects with a practical, the lab manuals show the experiments, and the guide on lab external and viva preparation explains what examiners usually ask. If you are in the final year, the placement section has company-wise tests and practice.',
  ]],
  ['If a note is missing or wrong', [
    'Coverage is uneven: the most notes are for B.E. (Engineering) subjects, with some for Pharmacy, BBA and Law. If your subject is missing, or a file is unreadable or out of date, tell us through the contact page. If you have good notes of your own, you can send them in and they are added for everyone.',
  ]],
];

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
  ['Job and internship updates', 'New openings for freshers are posted on the Telegram channel, telegram.me/ouallinone.'],
];
