/**
 * Company-wise test patterns (researched November 2026 from public prep guides and re-checked 13 Nov 2026; companies change
 * them between drives, so every page tells students to check their invitation).
 * Each section: [title, pool, questions, minutes]. Pools are defined in scripts/build-placements.mjs.
 */
export const COMPANIES = [
  {
    id: 'tcs-nqt',
    name: 'TCS NQT',
    full: 'National Qualifier Test for the Ninja, Digital and Prime roles',
    // Reported pay (CTC per year, UG; checked 1 Dec 2026 against PrepInsta, FACE Prep and EnggWave).
    rolesNote: 'All three roles come from the same NQT: your score decides which one you are offered. The full mocks below cover the whole test, so they prepare you for every role.',
    roles: [
      { role: 'Ninja', pay: 'about ₹3.4 LPA', test: 'The Foundation part of the NQT: numerical, verbal and reasoning (65 questions, about 76 minutes).', after: 'An interview round with technical, managerial and HR questions.' },
      { role: 'Digital', pay: 'about ₹7–7.3 LPA', test: 'Foundation plus the Advanced part: advanced aptitude (25 minutes) and 2 coding problems (90 minutes), with a good score.', after: 'A technical interview of about 1–1.5 hours (data structures, coding, projects), then HR.' },
      { role: 'Prime', pay: 'about ₹9–9.3 LPA', payNote: 'About ₹11.6–11.8 LPA for postgraduates.', test: 'The same NQT with the highest Advanced scores, especially in coding.', after: 'A longer, harder technical interview, then HR.' },
    ],
    about: 'TCS hires most freshers, on campus and off campus, through the National Qualifier Test (NQT) on TCS iON. The Foundation part decides the Ninja role (about ₹3.4 LPA); the Advanced part (harder aptitude and two coding problems) opens Digital (about ₹7 LPA) and Prime (about ₹9 LPA). Tests run every few weeks for pre-final and final-year students and recent graduates.',
    careers: 'https://www.tcsion.com/hub/national-qualifier-test/',
    // 2026 pattern as reported by preparation sites (checked against PrepInsta's TCS NQT syllabus,
    // 30 Nov 2026). Verbal changed: 20 sentence completion, 4 passage recall, 1 email in 26 minutes.
    // The mocks hold the multiple-choice parts; passage recall and email are on /placements/written.
    sections: [
      ['Numerical Ability', 'tcs-quant', 20, 25],
      ['Verbal Ability: Sentence Completion', 'sentence-completion', 20, 9],
      ['Reasoning Ability', 'tcs-reasoning', 20, 25],
      ['Advanced Quantitative and Reasoning', 'tcs-advanced', 15, 25],
    ],
    // The NQT has two parts that lead to different roles, so the mocks are grouped by part. The
    // Advanced Coding group holds coding papers (content/placements/coding-papers.mjs), not MCQ mocks.
    // Each full mock is the whole NQT in one go, like the real test: the four multiple-choice sections
    // (Foundation, then Advanced), then its Advanced Coding paper (content/placements/coding-papers.mjs).
    mockPlans: [1, 2, 3].map((n) => [`TCS NQT Full Mock ${n}`, [['Numerical Ability', 'tcs-quant-pyq', 20, 25], ['Verbal Ability: Sentence Completion', 'sentence-completion', 20, 9], ['Reasoning Ability', 'tcs-reasoning-pyq', 20, 25], ['Advanced Quantitative and Reasoning', 'tcs-advanced-pyq', 15, 25]], { next: `tcs-nqt-advanced-coding-${n}`, nextLabel: 'Advanced Coding: 2 problems, 90 min' }]),
    pattern: [
      ['Numerical Ability (Foundation)', null, 20, 25],
      ['Verbal Ability (Foundation): 20 sentence completion, 4 passage recall, 1 email', null, 25, 26],
      ['Reasoning Ability (Foundation)', null, 20, 25],
      ['Advanced Quantitative and Reasoning', null, 15, 25],
      ['Advanced Coding', null, 2, 90],
    ],
    written: 'Passage recall and email writing',
    // Topics the 2026 TCS NQT lists that students most often miss; shown as links on the company page.
    focus: [
      ['verbal/sentence-completion', 'Sentence completion'], ['aptitude/statistics', 'Statistics (mean, median, SD)'], ['aptitude/progressions', 'Series and progressions'],
      ['aptitude/equations', 'Equations'], ['reasoning/visual-reasoning', 'Visual reasoning'], ['reasoning/cube-nets', 'Cube nets'],
      ['reasoning/cubes-paper-folding', 'Cubes and paper folding'], ['reasoning/data-sufficiency', 'Data sufficiency'], ['reasoning/symbols-notations', 'Symbols and notations'],
      ['reasoning/venn-diagrams', 'Venn diagrams'], ['reasoning/logical-deduction', 'Statement and conclusion'], ['written', 'Passage recall and email'],
    ],
    extra: 'The Foundation part (65 questions, 76 minutes) decides Ninja; the Advanced part (about 14–16 questions plus 2 coding problems, 115 minutes) opens Digital and Prime, followed by a technical and an HR interview. The same NQT is used for on-campus and off-campus hiring. There is no negative marking and the test is not adaptive. Each full mock above is the whole NQT in one go: the Foundation and Advanced multiple-choice sections (75 questions, 84 minutes), then two Advanced Coding problems in 90 minutes. Passage recall and email writing are practised on their own timed page. TCS CodeVita, a separate coding contest, can also lead to job offers for top performers.',
    tips: [
      'There is no negative marking, so answer every question.',
      'You can go back to questions within the current section, but you cannot switch to another section once you move on, so finish each section before you leave it.',
      'Reasoning includes picture questions (figure series, mirror images, cube nets, paper folding) and Venn diagrams: practise them so the format is familiar.',
      'Sentence completion gives you about 25 seconds a question: decide what the blank needs (word form, tense, preposition) before reading the options.',
      'Passage recall: you get 30 seconds to read and 90 seconds to write. Note the main idea and 3–4 key facts, then write them in your own words.',
      'Email writing: at least 100 words in 9 minutes. Use a subject line, a formal greeting, one paragraph per point and a polite sign-off.',
      'An on-screen calculator and rough pad are provided. Keep your eyes on the screen, and do not switch tabs: switching ends the test.',
    ],
  },
  {
    id: 'infosys',
    name: 'Infosys',
    full: 'On-campus and off-campus test, InfyTQ and the SP / DSE coding round',
    // Jobs, the test that leads to each, and reported pay (CTC per year). Sources, checked 1 Dec 2026:
    // Business Standard (Infosys 2026 fresher pay: SP L1/L2/L3 ₹11/16/21 LPA, DSE ₹7 LPA), drive listings
    // (DSE ₹6.25 LPA + joining bonus), AmbitionBox via upGrad (SE about ₹3.6 LPA), PrepInsta (tests).
    roles: [
      { role: 'Systems Engineer (SE)', pay: 'about ₹3.6 LPA', test: 'The online test (same on campus and off campus): 7 sections, 60 questions in 120 minutes.', after: 'One interview with technical and HR questions. Most Infosys freshers join in this role.', go: 'on-campus' },
      { role: 'Digital Specialist Engineer (DSE)', pay: 'about ₹6.25–7 LPA', test: 'The SP / DSE coding round: 3 problems in 3 hours (4 in the November 2026 in-person rounds). A moderate score leads to DSE.', after: 'A technical interview (coding, data structures, projects) and an HR interview.', go: 'sp-dse' },
      { role: 'Specialist Programmer (SP)', pay: '₹11, 16 or 21 LPA (levels L1–L3)', test: 'The same SP / DSE coding round with a higher score, or the HackWithInfy coding contest.', after: 'A deeper technical interview and an HR interview. The level depends on your performance.', go: 'sp-dse' },
      { role: 'InfyTQ certification (a route, not a separate job)', pay: 'leads to SE, or DSE / SP', test: 'Round 1: 10 language MCQs (Python or Java), 10 DBMS MCQs and 2 coding problems in 3 hours; 65% clears it. Round 2 (optional): 3 harder coding problems.', after: 'Clearing round 1 gives a Systems Engineer interview; doing well in round 2 can lead to DSE or SP.', go: 'infytq' },
    ],
    about: 'Infosys hires Systems Engineers through an online test with reasoning, maths, verbal, pseudocode and puzzle sections (the same on campus and off campus). Students can also come through the InfyTQ certification, and Specialist Programmer (SP) and Digital Specialist Engineer (DSE) roles have a harder coding round. Everything for all three is on this page.',
    careers: 'https://www.infosys.com/careers/',
    // 2026 pattern as reported by preparation sites (checked against PrepInsta's Infosys syllabus,
    // 30 Nov 2026): 7 sections, 60 questions, 120 minutes. English Grammar and English Writing are
    // the newer sections; the Puzzle section is numerical puzzles. The mocks hold the six
    // multiple-choice sections; English Writing (essay or email) is on /placements/written.
    sections: [
      ['Logical Reasoning', 'infosys-reasoning', 15, 25],
      ['Mathematical Ability', 'infosys-quant', 10, 35],
      ['Verbal Ability', 'infosys-verbal', 20, 20],
      ['Pseudocode', 'infosys-pseudocode', 5, 10],
      ['Puzzle Solving', 'numpuzzles', 4, 10],
      ['English Grammar', 'grammar', 5, 10],
    ],
    // Three mocks of the Systems Engineer test, which is the same for on-campus and off-campus drives.
    mockPlans: [1, 2, 3].map((n) => [`Infosys On-Campus Mock Test ${n}`, null]),
    pattern: [
      ['Logical Reasoning', null, 15, 25],
      ['Mathematical Ability', null, 10, 35],
      ['Verbal Ability', null, 20, 20],
      ['Pseudocode', null, 5, 10],
      ['Puzzle Solving (numerical puzzles)', null, 4, 10],
      ['English Grammar', null, 5, 10],
      ['English Writing (short essay or formal email)', null, 1, 10],
    ],
    written: 'Essay and email writing',
    focus: [
      ['reasoning/cryptarithmetic', 'Cryptarithmetic'], ['reasoning/data-sufficiency', 'Data sufficiency'], ['reasoning/logical-deduction', 'Logical deduction'],
      ['reasoning/most-logical-choice', 'Most logical choice'], ['reasoning/numerical-puzzles', 'Numerical puzzles'], ['technical/pseudocode', 'Pseudocode'],
      ['aptitude/progressions', 'Series and progressions'], ['aptitude/permutations-combinations', 'Permutations and combinations'], ['verbal/word-analogies', 'Word analogies'],
      ['verbal/sentence-selection', 'Sentence selection'], ['verbal/error-spotting', 'Error spotting (English Grammar)'], ['written/essay-writing', 'Essay writing'],
    ],
    extra: 'Each section has its own timer and a cut-off, so a very weak section can stop you even with a good total. The mock tests here cover the six multiple-choice sections (59 questions, 110 minutes); practise the English Writing task on the essay and email page. The same pattern is used for on-campus, off-campus and referral drives (January 2026). Reported cut-offs are about 65% in each section, or the 70th–80th percentile depending on the college and drive. Specialist Programmer and Digital Specialist Engineer roles have a separate coding round (see below).',
    tips: [
      'There is no negative marking, so answer every question.',
      'Every section has its own cut-off: do not leave any section weak, even the 5-question ones.',
      'Logical Reasoning is reported as the hardest section. Cryptarithmetic, data sufficiency, puzzles and syllogisms come up often.',
      'Maths has only 10 questions in 35 minutes, so the problems are long. Write the working neatly to avoid slips.',
      'Pseudocode carries more weight per question: trace loops and variable values on paper, line by line.',
      'Puzzle Solving is numerical: magic squares, number figures and pyramids. Find the rule from the examples and check it on every figure.',
      'English Writing: plan for one minute, then write a short essay (introduction, two or three points, conclusion) or a formal email. Leave a minute to check spelling.',
      'Log in within 15 minutes of your slot\'s start time; the login window closes after that.',
    ],
  },
  {
    id: 'infytq',
    // Shown inside the Infosys page (its own group of mocks), not as a separate company.
    partOf: 'infosys',
    name: 'InfyTQ',
    full: 'InfyTQ certification (Python or Java, and DBMS)',
    about: 'InfyTQ is Infosys\'s certification route for engineering students: a certification round of language and DBMS MCQs with hands-on coding (65% to clear, which makes you eligible for a Systems Engineer interview), and an optional Advantage round of harder coding for Digital Specialist Engineer and Specialist Programmer roles. The pattern here is as reported in 2024; check Infosys Springboard for the current rules.',
    careers: 'https://infyspringboard.onwingspan.com/',
    // Pattern from PrepInsta's InfyTQ syllabus and interview-experience pages (read 1 Dec 2026; pages
    // dated 2023-24): Certification round, 3 hours in all: 10 MCQs on the chosen language (Python or
    // Java), 10 DBMS MCQs and 2 hands-on coding problems; 65% to clear. Advantage round: 3 coding
    // problems (50, 75, 100 marks) in 3 hours. The mocks hold the MCQ part, topic by topic.
    sections: [
      ['Python MCQs', 'infytq-python', 10, 20],
      ['DBMS MCQs', 'infytq-dbms', 10, 20],
    ],
    mockPlans: [
      ['InfyTQ Python Mock 1', [['Python MCQs', 'infytq-python', 10, 20], ['DBMS MCQs', 'infytq-dbms', 10, 20]]],
      ['InfyTQ Python Mock 2', [['Python MCQs', 'infytq-python', 10, 20], ['DBMS MCQs', 'infytq-dbms', 10, 20]]],
      ['InfyTQ Java Mock 1', [['Java MCQs', 'infytq-java', 10, 20], ['DBMS MCQs', 'infytq-dbms', 10, 20]]],
      ['InfyTQ Java Mock 2', [['Java MCQs', 'infytq-java', 10, 20], ['DBMS MCQs', 'infytq-dbms', 10, 20]]],
    ],
    pattern: [
      ['Certification round: language MCQs (Python or Java)', null, 10, 20],
      ['Certification round: DBMS MCQs', null, 10, 20],
      ['Certification round: hands-on coding (your language)', null, 2, 140],
    ],
    extra: 'The certification round has 3 hours in all, shared across its parts; the split above is a suggested plan (about 40 minutes for the 20 MCQs, the rest for coding). You need 65% to clear it. The Advantage round (optional, for DSE and SP) is 3 coding problems worth 50, 75 and 100 marks in 3 hours, on data structures and competitive coding; the Infosys SP / DSE coding papers are good practice for it. The mock tests here hold the 20 MCQs: two in Python and two in Java, each with questions from every syllabus topic.',
    focus: [
      ['technical/infytq-python', 'InfyTQ Python'], ['technical/infytq-java', 'InfyTQ Java'], ['technical/infytq-dbms', 'InfyTQ DBMS and SQL'],
      ['/placements/companies/infosys#sp-dse', 'Advantage round practice (SP / DSE coding papers)'], ['/placements/coding?company=infosys', 'Infosys coding questions'],
    ],
    tips: [
      'Pick the language you code fastest in; the MCQs and the hands-on problems both use it.',
      'Python MCQs: trace loops, slicing, dictionaries, default arguments and class variables on paper. Java MCQs: integer division, String vs ==, overloading vs overriding, static and final.',
      'DBMS has one question from almost every topic: revise DDL vs DML, joins, GROUP BY with HAVING, subqueries, ACID, normal forms and the kinds of NoSQL databases.',
      'Leave most of the 3 hours for the two coding problems. Get each one passing the sample cases before improving it.',
      'Clearing 65% gives a Systems Engineer interview; aim higher and take the Advantage round if you want DSE or SP.',
    ],
  },
  {
    // Day 1 of the college visits: one general paper for every student, whatever company they are aiming at.
    // Unlisted (partOf), reached by link: /placements/mock/campus-day1-mock-1. Part 1 is 20 minutes of
    // previously asked aptitude, then the coding paper (campus-day1-coding) gets the other 40 minutes so the
    // code editor and judge get a real test before the paid company-pattern mock on Day 2.
    id: 'campus-day1',
    partOf: 'campus-day1',
    name: 'Campus Day 1 Assessment',
    full: 'General online mock assessment: aptitude and coding',
    about: 'A one-hour general assessment used in college sessions: previously asked aptitude, reasoning and verbal questions (20 minutes), then coding (40 minutes).',
    careers: 'https://ouallinone.com/placements/',
    sections: [
      ['Quantitative Aptitude', 'tcs-quant-pyq', 8, 8],
      ['Logical Reasoning', 'tcs-reasoning-pyq', 6, 7],
      ['Verbal Ability', 'verbal', 6, 5],
    ],
    mockPlans: [['Campus Day 1 Assessment', null, { next: 'campus-day1-coding', nextLabel: 'Coding: 2 problems, 40 min' }]],
    pattern: [
      ['Quantitative Aptitude', null, 8, 8],
      ['Logical Reasoning', null, 6, 7],
      ['Verbal Ability', null, 6, 5],
      ['Coding', null, 2, 40],
    ],
    tips: [],
  },
  {
    id: 'wipro-elite-nth',
    name: 'Wipro Elite NTH',
    full: 'Aptitude test, essay and coding round for the Project Engineer, Turbo and Elite roles',
    // Jobs and reported pay (CTC per year). Source: PrepInsta's Wipro salary page (17 Feb 2025) and Elite NTH
    // placement-papers page (2025), read 2 Dec 2026. PrepInsta gives no separate test for Turbo or WILP, and its
    // 2025 pages conflict on a few details (verbal question count, essay length, adaptive or not).
    rolesNote: 'Wipro uses one test (aptitude, essay and coding), not a separate one per role. Your score and the interviews decide the role, so the mocks below prepare you for all of them.',
    roles: [
      { role: 'Project Engineer', pay: 'about ₹3.5 LPA', payNote: 'Plus a ₹25,000 bonus after 6 months, as reported. A 12-month service agreement applies.', test: 'The Wipro online test: 3 aptitude sections (52 questions, 48 minutes), a written essay (20 minutes) and 2 coding problems (60 minutes).', after: 'A technical interview and an HR interview.' },
      { role: 'Turbo Engineer', pay: 'up to about ₹7.5 LPA', payNote: 'Reported as a ceiling, not a fixed figure.', test: 'Reported as the higher role for strong coding scores in the same test.', after: 'A technical interview (coding, projects) and an HR interview.' },
      { role: 'Elite National Talent Hunt (NTH)', pay: 'about ₹3.5 LPA', test: 'The same test, taken through the NTH drive (128 minutes in all).', after: 'A technical interview (C, digital electronics, your project) and an HR interview (why Wipro, higher studies, strengths).' },
    ],
    about: 'Wipro hires freshers through its online test (the Elite National Talent Hunt drive and campus drives): an aptitude test, an essay and a coding round, then technical and HR interviews. Reported pay is about ₹3.5 LPA for Project Engineer and Elite NTH, with Turbo reported up to about ₹7.5 LPA for strong coders. Registration usually opens between July and September, for final-year students (eligibility reported as 60% throughout and no backlogs; check your invitation).',
    careers: 'https://careers.wipro.com/',
    // Pattern as reported by PrepInsta's Wipro syllabus page (checked 30 Nov 2026; the page is labelled 2025):
    // Quants 16/16 min, Logical 14/14 min, Verbal 22/18 min, Written Communication (essay) 1/20 min,
    // Coding 2/60 min, 128 minutes in all, no negative marking, sectional cut-offs. Mocks hold the
    // three aptitude sections; the essay is on /placements/written/essay-writing.
    sections: [
      ['Quantitative Aptitude', 'wipro-quant', 16, 16],
      ['Logical Reasoning', 'wipro-reasoning', 14, 14],
      ['Verbal Ability', 'wipro-verbal', 22, 18],
    ],
    pattern: [
      ['Quantitative Aptitude', null, 16, 16],
      ['Logical Reasoning', null, 14, 14],
      ['Verbal Ability', null, 22, 18],
      ['Written Communication Test (essay, 200–400 words)', null, 1, 20],
      ['Coding', null, 2, 60],
    ],
    written: 'Essay writing',
    extra: 'The aptitude part (52 questions in 48 minutes) has about a minute per question, so speed matters more than in most tests. The mock tests here cover the three aptitude sections; practise the essay on the essay page (choose the Wipro timer: 20 minutes, 200+ words) and the coding problems below. Coding topics reported: arrays and matrices, strings, linked lists, stacks, searching and sorting, in C, C++, Java or Python. There is no negative marking and each section has its own cut-off. Guides disagree on the verbal question count (18 to 22), the essay length (100 to 400 words) and whether the test adapts, so trust your invitation over any guide.',
    focus: [
      ['aptitude/logarithms', 'Logarithms'], ['aptitude/surds-indices', 'Surds and indices'], ['aptitude/algebra', 'Algebra'], ['aptitude/coordinate-geometry', 'Coordinate geometry'],
      ['aptitude/trains', 'Problems on trains'], ['reasoning/decision-tables', 'Selection and decision tables'], ['reasoning/logical-word-sequence', 'Logical word sequence'], ['reasoning/logical-deduction', 'Statement and conclusion'],
      ['reasoning/coding-decoding', 'Coding-decoding'], ['verbal/voice-speech', 'Voice and speech'], ['verbal/sentence-correction', 'Sentence improvement'], ['written/essay-writing', 'Essay writing'],
    ],
    tips: [
      'There is no negative marking, so answer every question.',
      'Quants is 16 questions in 16 minutes and Logical 14 in 14: about one minute each. Skip anything that needs long working and come back if time is left.',
      'Each section has its own cut-off, so do not leave any section weak.',
      'Quants includes topics other companies rarely ask: logarithms, surds and indices, algebra and coordinate geometry. Learn the basic rules for each.',
      'Logical includes selection and decision tables: check every condition, then apply an exception only if exactly one condition fails.',
      'Essay: 20 minutes for 200–400 words on a situation. Plan for two minutes (introduction, two or three points, conclusion) and keep the sentences simple and correct.',
      'Coding: two problems in 60 minutes. Get both to pass the basic test cases before polishing one.',
    ],
    essay: ['Should colleges make internships compulsory for engineering students?', 'Is artificial intelligence creating more jobs than it replaces?', 'How can technology improve public transport in Indian cities?'],
  },
  {
    id: 'cognizant-genc',
    name: 'Cognizant GenC',
    full: 'Cognizant GenC / GenC Next assessment',
    about: 'Cognizant hires freshers as GenC, GenC Next and GenC Elevate. The process has a communication test, an aptitude test (numerical, logical, verbal) and a technical round based on your chosen cluster.',
    careers: 'https://careers.cognizant.com/',
    sections: [
      ['Numerical Ability', 'quant', 25, 35],
      ['Logical Reasoning', 'reasoning', 35, 45],
      ['Verbal Ability', 'verbal', 20, 20],
    ],
    extra: 'The technical round focuses on coding and SQL (and Java or Python depending on the cluster).',
    tips: ['Logical reasoning is the longest section; practise seating, syllogisms and series.', 'Revise basic SQL queries for the technical round.'],
  },
  {
    id: 'accenture',
    name: 'Accenture',
    full: 'Accenture cognitive and technical assessment',
    about: 'Accenture\'s fresher assessment (2026, as reported) has a behavioural questionnaire and game-based cognitive tests, then a technical MCQ round (pseudocode, networking, security and cloud, MS Office, computer fundamentals) and coding, and finally a spoken English communication test.',
    careers: 'https://www.accenture.com/in-en/careers',
    // 2026 pattern as reported by PrepInsta's Accenture syllabus page (read 1 Dec 2026): Behavioural 54/20,
    // Cognitive games 3/20, Technical MCQs 45/45, Coding 3/60, Communication about 20/30; 125 questions,
    // 175 minutes; no negative marking; every round eliminates. English, critical and abstract reasoning
    // are marked "not asked anymore". Mocks hold the technical MCQ round.
    sections: [
      ['Pseudocode', 'pseudocode', 15, 15],
      ['Networking, Security and Cloud', 'netsec', 15, 15],
      ['MS Office and Common Applications', 'msoffice', 10, 10],
      ['Computer Fundamentals', 'compfund', 5, 5],
    ],
    pattern: [
      ['Behavioural assessment (personality statements)', null, 54, 20],
      ['Cognitive assessment (3 games)', null, 3, 20],
      ['Technical assessment (MCQs)', null, 45, 45],
      ['Coding', null, 3, 60],
      ['Communication assessment (spoken English)', null, 20, 30],
    ],
    written: 'Spoken English practice',
    extra: 'The mock tests here cover the technical MCQ round (45 questions in 45 minutes). The behavioural questionnaire and the games have no right answers to practise; read the Accenture assessment guide for what they measure. Practise the communication round on the spoken English page and the coding round below (3 problems, about 20 minutes each). Older drives also had English, critical reasoning and abstract reasoning sections; the verbal and reasoning practice covers those if your drive still uses them.',
    focus: [
      ['/guides/accenture-assessment-guide', 'Accenture assessment guide'], ['technical/pseudocode', 'Pseudocode'], ['technical/networking-security-cloud', 'Networking, security and cloud'],
      ['technical/ms-office', 'MS Office and common applications'], ['technical/computer-fundamentals', 'Computer fundamentals'], ['written/speaking', 'Spoken English practice'],
      ['coding', 'Coding questions'], ['reasoning/visual-reasoning', 'Visual reasoning (for the games)'], ['reasoning/number-series', 'Number series (for the games)'],
    ],
    tips: [
      'There is no negative marking, and every round can eliminate you: prepare all of them, not just the technical part.',
      'Behavioural assessment: answer honestly, quickly and consistently. The same idea is often asked twice in different words.',
      'Games: read every rule and use the practice round; accuracy matters as much as speed. Take the test on a laptop with a stable connection.',
      'Technical: revise OSI layers, common ports and protocols, cloud service models (IaaS, PaaS, SaaS) and Excel functions such as IF, VLOOKUP and COUNTA. Trace pseudocode line by line.',
      'Coding: 3 problems in 60 minutes. Read all three, start with the easiest, and make each pass the sample cases before optimising.',
      'Communication: headphones, a quiet room, and a steady pace. If you make a mistake, keep going instead of restarting.',
    ],
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    full: 'Capgemini online assessment',
    about: 'Capgemini\'s assessment has pseudocode MCQs, an English test, game-based aptitude games and a behavioural profile. The game-based part cannot be practised as MCQs, but pseudocode and English can.',
    careers: 'https://www.capgemini.com/in-en/careers/',
    sections: [
      ['Pseudocode', 'pseudocode', 25, 25],
      ['English Communication', 'verbal', 25, 25],
    ],
    extra: 'The game-based aptitude round uses short puzzles (memory, patterns, grids). Stay calm and accurate; speed improves with practice.',
    tips: ['Pseudocode is the most important MCQ section; practise loops, recursion and bitwise operations.', 'The behavioural section has no right answers; answer honestly and consistently.'],
    focus: [
      ['technical/pseudocode', 'Pseudocode'], ['technical/c', 'C programming'], ['technical/computer-fundamentals', 'Computer fundamentals'],
      ['verbal/sentence-completion', 'Sentence completion'], ['verbal/error-spotting', 'Error spotting'], ['verbal/reading-comprehension', 'Reading comprehension'],
    ],
    guide: [
      ['How the process is usually described', [
        `Reports describe an online assessment with pseudocode and technical questions, an English communication test, game-based aptitude tasks and a behavioural profile. Many drives then add a coding round followed by technical and HR interviews. Different sources disagree about exact question counts and about which parts a given drive uses, so read your own invitation before you plan your time.`,
      ]],
      ['Pseudocode: trace it, do not guess', [
        `Pseudocode is the part you can practise most. Write the variables in a small table and update them line by line, one row for every pass of a loop. Most wrong answers come from the same few traps: integer division (7 / 2 is 3 in C-style languages), the difference between i++ and ++i, a loop that stops one step early or late, operator precedence, and a recursive function whose base case you overlooked.`,
        `Learn what the common patterns compute: a loop that adds the digits of a number, reverses it, counts set bits, swaps two values through a temporary variable, or calls itself with n - 1. Recognising the pattern is faster than tracing, but trace whenever you are not sure.`,
      ]],
      ['English communication', [
        `Expect short grammar and vocabulary questions: sentence completion, spelling, error spotting and a passage. Fix the basics first: subject-verb agreement, tenses, articles, prepositions and commonly confused words. If your drive includes a spoken part, practise reading a paragraph aloud at an even pace and answering a question in three or four complete sentences.`,
      ]],
      ['Games and the behavioural profile', [
        `The game-based tasks are short puzzles about memory, patterns and grids, so you cannot cram for them in the usual way. Take the test rested, in a quiet place with a stable connection, and read each instruction fully before the timer starts. The behavioural questions have no right answers: answer as you really behave, because the same trait is often asked more than once in different words.`,
      ]],
    ],
  },
  {
    id: 'hcltech',
    name: 'HCLTech',
    full: 'HCLTech fresher online test',
    about: 'HCLTech\'s fresher test usually has four equal sections: quantitative, logical, verbal and technical, each with its own timer.',
    careers: 'https://www.hcltech.com/careers',
    sections: [
      ['Quantitative Aptitude', 'quant', 15, 15],
      ['Logical Reasoning', 'reasoning', 15, 15],
      ['Verbal Ability', 'verbal', 15, 15],
      ['Technical', 'cs', 15, 15],
    ],
    tips: ['Each section has a separate time limit; move on quickly from hard questions.', 'Technical questions cover C, OOP, DBMS and networking basics.'],
    focus: [
      ['aptitude/percentages', 'Percentages'], ['aptitude/profit-loss', 'Profit and loss'], ['aptitude/time-and-work', 'Time and work'], ['aptitude/speed-distance', 'Speed and distance'],
      ['reasoning/seating-arrangement', 'Seating arrangement'], ['reasoning/blood-relations', 'Blood relations'], ['reasoning/syllogisms', 'Syllogisms'],
      ['verbal/reading-comprehension', 'Reading comprehension'], ['verbal/error-spotting', 'Error spotting'], ['technical/c', 'C programming'], ['technical/dbms', 'DBMS'],
    ],
    guide: [
      ['How selection usually goes', [
        `Candidates report an online test first, then a technical interview and an HR interview. Some drives add a group discussion or a short spoken-English check, and the order changes between campuses and years, so treat this as a map and follow your own invitation.`,
        `The test is made of equal sections, each with its own timer, so you cannot borrow minutes from a section you are good at. That is the main thing to practise for: finish each section on its own clock.`,
      ]],
      ['Preparing for each section', [
        `Quantitative aptitude: with about a minute for each question, the basics decide your score. Percentages, profit and loss, ratio, averages, time and work and speed and distance appear in most aptitude tests, so learn the one-line method for each and practise doing the easy ones in under 40 seconds.`,
        `Logical reasoning: pick a fixed method for each family. Draw a table for seating and arrangement questions, write the chain for blood relations, and use Venn diagrams for syllogisms. Guessing at these costs more time than drawing.`,
        `Verbal ability: read the questions before a long passage, then look for the answers in it. For error spotting and sentence correction, check subject-verb agreement, tenses and prepositions first.`,
        `Technical: expect C output questions, object-oriented ideas, DBMS and networking basics. Work each output out on paper line by line; a question you guess is a question you will probably lose.`,
      ]],
      ['If there is a group discussion', [
        `Listen for the first minute, then add a point that builds on someone else's instead of repeating it. Speak in short, complete sentences, disagree politely and summarise if the group gets stuck. Group discussions are generally judged on clear thinking and on how you treat others, not on who speaks the most.`,
      ]],
      ['The interviews', [
        `The technical interview usually begins with your resume. Be ready to say what your project does, which part you built, which tools you used and one problem you solved. Then revise object-oriented basics (the four pillars with an example each), DBMS (keys, joins, normalisation, transactions) and one language in which you can write short programs, such as reversing a string or checking a prime number.`,
        `For the HR interview, prepare a two-minute introduction, your strengths and one weakness you are working on, why you want to join HCLTech, and your answer about moving to another city.`,
      ]],
    ],
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    full: 'Deloitte National Level Assessment (NLA)',
    about: 'Deloitte\'s National Level Assessment covers verbal, quantitative and logical ability, technical MCQs and coding. The exact sections vary by business area.',
    careers: 'https://www2.deloitte.com/in/en/careers.html',
    sections: [
      ['Verbal Ability', 'verbal', 13, 12],
      ['Quantitative Ability', 'quant', 10, 15],
      ['Logical Reasoning', 'reasoning', 12, 13],
      ['Technical MCQs', 'cs', 30, 20],
    ],
    extra: 'The real test adds two coding questions (about 30 minutes) after the MCQs, all in one 90-minute session. Practise the problems below.',
    tips: ['Technical MCQs often include DBMS, networking and programming output questions.', 'Watch the overall timer as well as each section.'],
    focus: [
      ['verbal/reading-comprehension', 'Reading comprehension'], ['aptitude/percentages', 'Percentages'], ['aptitude/data-interpretation', 'Data interpretation'],
      ['reasoning/data-sufficiency', 'Data sufficiency'], ['technical/dbms', 'DBMS'], ['technical/networking-security-cloud', 'Networking, security and cloud'], ['technical/pseudocode', 'Pseudocode'],
    ],
    guide: [
      ['How the test is usually described', [
        `The National Level Assessment is reported as one online test of about 90 minutes: verbal, quantitative and logical sections, technical multiple-choice questions and two coding questions. The split changes by business area and by year, so use the pattern above as a guide and the official notice as the rule.`,
      ]],
      ['Budgeting 90 minutes', [
        `Divide the time before you start. About 12 minutes for verbal, 15 for quantitative, 13 for logical and 20 for the technical questions leaves about 30 minutes for the two coding questions. The coding questions need the most thought, so finish the multiple-choice sections on schedule and protect those 30 minutes. Check in the instructions whether you can return to an earlier section; if you cannot, do not spend long on any single question.`,
      ]],
      ['Technical questions and coding', [
        `Technical questions are reported to cover programming output, DBMS, networking and some cyber security basics. For coding, read the input and output format twice, run your code on the sample, then try an empty input, a single element and the largest size before you submit. A correct simple solution is worth more than an unfinished clever one.`,
      ]],
      ['The interview', [
        `Deloitte is a professional services firm, so know what it does: audit and assurance, consulting, tax and advisory work, and the technology that supports them. Reports describe an interview driven by your resume that mixes project, technical, behavioural and HR questions, sometimes with a coding problem. Prepare two project stories in the form: the problem, what you did, the result and what you would change. Be ready to explain why you want this firm and where you want to be in a few years.`,
      ]],
    ],
  },
  {
    id: 'tech-mahindra',
    name: 'Tech Mahindra',
    full: 'Tech Mahindra fresher assessment',
    about: 'Tech Mahindra\'s online assessment (often on AMCAT/SHL) includes aptitude, logical reasoning, English and a short technical section, followed by an essay and a psychometric test.',
    careers: 'https://careers.techmahindra.com/',
    sections: [
      ['Quantitative Aptitude', 'quant', 12, 15],
      ['Logical Reasoning', 'reasoning', 12, 15],
      ['English Ability', 'verbal', 15, 15],
      ['Technical', 'cs', 10, 10],
    ],
    extra: 'The process also has an essay and a psychometric test with no right or wrong answers.',
    essay: ['Describe a challenge you faced in college and how you handled it.', 'Should social media platforms verify the age of their users?'],
    tips: ['The psychometric test checks consistency; answer honestly.', 'Plan your essay for two minutes before writing.'],
    focus: [
      ['written/essay-writing', 'Essay writing'], ['aptitude/percentages', 'Percentages'], ['reasoning/number-series', 'Number series'],
      ['verbal/sentence-correction', 'Sentence correction'], ['technical/dbms', 'DBMS'], ['technical/java', 'Java'],
    ],
    guide: [
      ['How the process is usually described', [
        `Reports describe an online test with aptitude, logical reasoning, English and technical sections, an essay and a psychometric test, then technical and HR interviews. Recent reports also mention an automated spoken-English assessment in some drives. The rounds and their order differ by year, so confirm with your placement cell.`,
      ]],
      ['The essay', [
        `The essay is a short, timed piece, often on a situation or a current issue. Plan for two minutes: a one-line opening that answers the question, two or three points with an example each, and a closing line. Keep the sentences short and correct; a short essay that is clear and free of mistakes is better than a long one full of them. Practise with a timer on the essay page.`,
      ]],
      ['Psychometric and communication tests', [
        `There are no right answers in the psychometric test. It checks whether your answers are consistent, so answer as you really are instead of guessing what the company wants. For a spoken test, speak at a steady pace in complete sentences and listen to the whole question before you answer. A quiet room and a headset help more than people expect.`,
      ]],
      ['The technical interview', [
        `Reports mention object-oriented concepts, DBMS with SQL queries written live, and basic data structures. Practise writing, not just reading: a query with a join, a GROUP BY with a condition, and a subquery. Revise arrays, strings, linked lists and sorting well enough to explain how each works and when you would use it.`,
      ]],
    ],
  },
  {
    id: 'ltimindtree',
    name: 'LTIMindtree',
    full: 'LTIMindtree fresher assessment',
    about: 'LTIMindtree\'s fresher assessment covers quantitative, logical and verbal ability with technical MCQs, and some drives add coding. Recent drives have used the WeCP platform.',
    careers: 'https://www.ltimindtree.com/careers/',
    sections: [
      ['Quantitative Aptitude', 'quant', 10, 20],
      ['Logical Reasoning', 'reasoning', 15, 25],
      ['Verbal Ability', 'verbal', 20, 20],
      ['Technical MCQs', 'cs', 10, 15],
    ],
    extra: 'The real test also has two coding problems (about 60 minutes) and a short psychometric test.',
    tips: ['Some drives have negative marking; avoid blind guesses unless you can rule out options.', 'Revise OOP, DBMS and basic data structures for the technical part.'],
    focus: [
      ['aptitude/ratio-proportion', 'Ratio and proportion'], ['aptitude/time-and-work', 'Time and work'], ['reasoning/logical-deduction', 'Logical deduction'],
      ['verbal/sentence-correction', 'Sentence correction'], ['technical/dbms', 'DBMS'], ['technical/computer-fundamentals', 'Computer fundamentals'],
    ],
    guide: [
      ['How the process is usually described', [
        `Reports describe an online assessment (aptitude, logical reasoning, English, technical multiple-choice questions and, in many drives, coding), then a technical interview and an HR interview. Some recent reports add an automated spoken-English or video interview, and results can take time to arrive. Recent drives have used the WeCP platform, so the test screen may look different from the mocks you take here.`,
      ]],
      ['Time and negative marking', [
        `The sections reported here are short and tight, for example 15 logical reasoning questions in 25 minutes and 10 quantitative questions in 20. Because some drives mark wrong answers down, do not fill the sheet blindly. Answer what you are sure of first, rule out options on the rest, and guess only when two options are left.`,
      ]],
      ['Coding on an online platform', [
        `A coding round of about 60 minutes for two problems leaves no time to start over. Read the whole statement, write down the input format and one tricky example, code the plain version first and run the sample before you optimise. Check that your program reads its input exactly the way the platform expects, since a wrong input format is a common cause of failed submissions. Submit a working version early, then improve it.`,
      ]],
      ['The interviews', [
        `The technical interview is reported to focus on your project, your resume and core concepts. Revise OOP, DBMS and the data structures you listed, and be ready to explain a short program out loud. For the HR round, prepare why LTIMindtree, your strengths, and your answer about relocation.`,
      ]],
    ],
  },
];
