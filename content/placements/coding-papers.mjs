/**
 * Timed coding papers. "reported" papers replay the problems one candidate (or a few candidates)
 * reported from a real coding round on that date; "mock" papers follow the reported pattern with
 * one easy, one medium and one hard problem. Problem ids come from content/placements/coding.mjs
 * (the build stops if an id is missing).
 */

// Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) coding round.
// Pattern as reported by preparation sites (checked against PrepInsta's SP/DSE pages, 1 Dec 2026):
// 3 problems in 3 hours (easy 20, medium 30, hard 50 marks), coding only, C / C++ / Java / Python /
// JavaScript. The November 2026 in-person rounds were reported with 4 problems.
export const INFOSYS_SP_DSE = {
  company: 'infosys',
  title: 'Specialist Programmer and Digital Specialist Engineer (SP / DSE)',
  about: 'Infosys hires Specialist Programmers (₹11, 16 or 21 LPA by level, as announced for 2026) and Digital Specialist Engineers (about ₹6.25–7 LPA) through a separate coding round. A higher score is reported to lead to SP and a moderate one to DSE; shortlisted candidates then have a technical interview and an HR interview.',
  pattern: [
    ['Problem 1 (easy: arrays, strings, basic algorithms)', 1, 'about 30 min', 20],
    ['Problem 2 (medium: usually greedy)', 1, 'about 50 min', 30],
    ['Problem 3 (hard: usually dynamic programming)', 1, 'about 70 min', 50],
  ],
  minutes: 180,
  notes: [
    'All three problems share one 3-hour timer, and you can switch between them. Marks come from the hidden test cases each solution passes, so a partly correct solution still earns marks.',
    'Allowed languages are reported as C, C++, Java, Python and JavaScript, and you can use a different one for each problem.',
    'The in-person rounds in November 2026 were reported with four problems (a greedy one and three dynamic programming or graph ones) in the same time.',
    'Reported eligibility: 65% or 6.8 CGPA in graduation with no active backlogs, and 60% in Class 10 and 12.',
  ],
  tips: [
    'Read all the problems first and start with the one you are surest of. A full solution to the easy problem plus partial marks on the others is a good score.',
    'Write a simple brute-force solution first for the hard problem: it often passes the small test cases and gives you marks while you think about the fast one.',
    'Practise dynamic programming most: counting with a modulus, knapsack-style choices and states with "what was the last item".',
    'Use 64-bit integers (long in Java, long long in C++) whenever sums or products can pass 2 × 10^9.',
  ],
};

export const CODING_PAPERS = [
  {
    id: 'campus-day1-coding',
    kind: 'mock', company: 'campus-day1', date: 'Day 1',
    title: 'Campus Day 1 Assessment: Coding',
    note: 'Two previously asked problems (one easy, one medium) reported from TCS, Wipro, Infosys, Accenture and HCLTech tests. Python, JavaScript, C, C++ and Java are allowed.',
    minutes: 40,
    marks: [40, 60],
    problems: ['first-unique-char', 'subarray-sum-k'],
  },
  {
    id: 'infosys-sp-dse-6-dec-2026',
    kind: 'reported', company: 'infosys', date: '6 Dec 2026',
    title: 'Infosys SP / DSE coding round, 6 Dec 2026',
    note: 'Ten questions with different patterns, collected from student reports after the 6 Dec round. Different students got different questions in the same shift, so these are not the only ones asked. Some statements were remembered roughly, so each fixes the unclear rules in one clear way.',
    problems: ['street-blocks', 'choir-rows', 'two-photos-frame', 'least-change', 'street-lamps', 'half-fare-pass', 'arcade-credits', 'canoe-balance', 'keyframes', 'bead-pieces'],
  },
  {
    id: 'infosys-sp-dse-29-nov-2026',
    kind: 'reported', company: 'infosys', date: '29 Nov 2026',
    title: 'Infosys SP / DSE coding round, 29 Nov 2026 (shift 1)',
    note: 'The four problems one candidate reported from the in-person round. They were remembered roughly, so each statement fixes the unclear rules in one clear way.',
    problems: ['clothes-on-rope', 'hallway-tiling', 'birdsong-subsequences', 'paper-folding'],
  },
  {
    id: 'infosys-sp-dse-29-nov-2026-b',
    kind: 'reported', company: 'infosys', date: '29 Nov 2026',
    title: 'Infosys SP / DSE coding round, 29 Nov 2026 (another candidate)',
    note: 'The three problems a second candidate remembered from the same day.',
    problems: ['sandwich-profit', 'loose-stones', 'common-substrings'],
  },
  {
    id: 'infosys-sp-dse-22-nov-2026-klu',
    kind: 'reported', company: 'infosys', date: '22 Nov 2026',
    title: 'Infosys SP / DSE coding round, 22 Nov 2026 (KLU Bachupally, Hyderabad, morning)',
    note: 'The four problems reported from the morning shift at KLU Bachupally. The candidate only half remembered the last one, so it is our version of it.',
    problems: ['cut-the-strips', 'pick-cards-ends', 'bike-gears', 'pond-stones'],
  },
  {
    id: 'infosys-sp-dse-22-nov-2026',
    kind: 'reported', company: 'infosys', date: '22 Nov 2026',
    title: 'Infosys SP / DSE coding round, 22 Nov 2026 (other shifts)',
    note: 'Problems other candidates reported from the same day, put together as one paper.',
    problems: ['saplings-pots', 'loyalty-stickers', 'domino-squares', 'two-ships'],
  },
  // Mocks in the Nov–Dec 2026 pattern: 4 problems in 3 hours (an easy one, two medium, one hard, mostly
  // greedy and dynamic programming), built from problems candidates reported from those rounds. The
  // reported rounds themselves are listed as previously asked questions by date, not as timed papers,
  // because a date's list mixes what different candidates and shifts got.
  ...[
    ['street-blocks', 'least-change', 'half-fare-pass', 'keyframes'],
    ['clothes-on-rope', 'hallway-tiling', 'pond-stones', 'birdsong-subsequences'],
    ['choir-rows', 'cut-the-strips', 'canoe-balance', 'domino-squares'],
    ['two-photos-frame', 'saplings-pots', 'loose-stones', 'bead-pieces'],
  ].map((problems, i) => ({
    id: `infosys-sp-dse-2026-mock-${i + 1}`,
    kind: 'mock', company: 'infosys', date: null,
    title: `Infosys SP / DSE Mock ${i + 1}`,
    note: 'Four problems in 3 hours, like the November and December 2026 rounds: one easy, two medium and one hard, all reported by candidates from those rounds.',
    problems, // marks for the 4-problem rounds are not reported, so each problem counts the same
  })),
  ...[
    ['equal-pieces', 'defeat-monsters', 'binary-ugliness'],
    ['gym-tired', 'vacation-days', 'max-xor-sum'],
    ['sandwich-profit', 'mountain-array', 'max-xor-half'],
  ].map((problems, i) => ({
    id: `infosys-sp-dse-mock-${i + 1}`,
    kind: 'mock', company: 'infosys', date: null,
    title: `Infosys SP / DSE Mock ${i + 5}: 3 problems (earlier pattern)`,
    // No longer listed (the owner kept only the four 2026-pattern mocks); the pages stay so old links work.
    unlisted: true,
    note: 'One easy, one medium and one hard problem in 3 hours, like the reported pattern (20, 30 and 50 marks).',
    problems,
    marks: [20, 30, 50],
  })),
  // TCS NQT Advanced Coding: 2 problems in 90 minutes (PrepInsta's TCS NQT pages, 2026). Practice
  // problems written for this site in that style, not reported questions.
  ...[
    ['date-after-days', 'stock-k-trades'],
    ['railway-platforms', 'grid-paths-blocked'],
    ['subarray-sum-k', 'weighted-jobs'],
  ].map((problems, i) => ({
    id: `tcs-nqt-advanced-coding-${i + 1}`,
    kind: 'mock', company: 'tcs-nqt', date: null, prev: `tcs-nqt-mock-${i + 1}`,
    title: `TCS NQT Full Mock ${i + 1}: Advanced Coding`,
    note: `Part 2 of TCS NQT Full Mock ${i + 1}: two problems in 90 minutes, like the Advanced Coding section that Digital and Prime need. Practice problems written for this site in the style of the real test.`,
    problems,
    minutes: 90,
    marks: [50, 50],
  })),
];
