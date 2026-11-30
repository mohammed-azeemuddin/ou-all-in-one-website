/**
 * Guides: original articles written for this site (study method, grades, placements, interviews).
 * Read by the Guides pages (loaded only when a guide is opened) and by scripts/prerender.mjs, so
 * visitors and search engines get the same text. No imports here: the build script loads this file.
 *
 * A guide is { id, title, description, intro, updated, sections: [[heading, blocks]] }.
 * A block is a paragraph (string), { ul: [...] } or { ol: [...] }. Inside any text, [words](/path)
 * is a link. Keep facts to what the site itself holds or what is plain arithmetic; nothing here
 * states Osmania University rules beyond the grade points the SGPA calculator already uses.
 */

/** Splits "a [b](/c) d" into ['a ', { text: 'b', href: '/c' }, ' d']. */
export function inline(text) {
  const out = [];
  let last = 0;
  for (const m of String(text).matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export const GUIDES = [
  {
    id: 'how-to-use-previous-question-papers',
    title: 'How to use previous question papers to prepare for an exam',
    description: 'A step-by-step method for studying from previous year question papers: when to start, how to find repeated questions, how to time a mock paper and how to check your own answers.',
    intro: 'Previous papers are the closest thing you have to the real exam. Most students only read them the night before. Used properly, a week earlier, they tell you what to study, how deep to go and how fast you need to write.',
    updated: '2026-11-27',
    sections: [
      ['Start with the papers, not with unit 1', [
        'Before you open the textbook, collect every paper you can find for the subject and read them once, quickly. You are not solving anything yet. You are looking at the shape of the paper: how many parts it has, how many questions you must answer, how the marks are split and whether you get a choice.',
        'This takes twenty minutes and changes how you study. A subject that looked like five heavy units often turns out to ask the same kinds of questions again and again. You can find papers for your subject under [previous question papers](/papers); each subject page lists them from the newest exam to the oldest.',
      ]],
      ['Make a question map', [
        'Take one sheet of paper and write the unit numbers across the top. Go through each paper and put every question under its unit, with the exam it came from. Three or four papers are enough to see the pattern.',
        { ul: [
          'A topic that appears in most papers is a must-prepare. Learn it well enough to write it without notes.',
          'A topic that appears once or twice is a should-prepare. Know the outline and one worked example.',
          'A unit that never produces a long question still feeds the short-answer part. Learn its definitions and formulas.',
        ] },
        'The map also shows you what the examiners like: derivations, numerical problems, diagrams or comparisons. Prepare in the form they ask for. If a topic always comes as "explain with a neat diagram", practise the diagram.',
      ]],
      ['Study from the map', [
        'Now study, but in the order of the map: the must-prepare topics first, in every unit, before the rest. For each one, write a model answer in your own words and keep it. Those sheets are what you revise from on the last day, not the textbook.',
        'If you do not have notes for a subject, check the [notes section](/notes). For numerical subjects, solve the problem from the paper yourself before you look at any solution. Reading a solved problem feels like understanding; it is not the same as being able to start one from a blank page.',
      ]],
      ['Sit one full paper with a timer', [
        'At least three days before the exam, take the newest paper you have not looked at closely and write it in full, in one sitting, for the full duration, with your phone away. This is the step most students skip, and it is the one that helps most.',
        { ul: [
          'You find out how long a full answer really takes you to write.',
          'You find the topics you thought you knew but could not begin.',
          'You practise choosing questions under pressure, which is a skill of its own.',
        ] },
        'When you finish, mark it yourself against your notes. Be strict. For every answer you could not complete, write down why: did not know it, knew it but ran out of time, or made a mistake in the working. Each reason needs a different fix.',
      ]],
      ['Plan your time inside the paper', [
        'Divide the minutes by the marks before you enter the hall. If a paper carries 70 marks in 180 minutes, that is about two and a half minutes a mark, so a 10-mark answer gets roughly 25 minutes and no more. Keep the last ten minutes to number your answers, underline headings and check that you attempted the right count of questions.',
        'Start with the question you know best, not question one. A strong first answer settles you and sets the tone for whoever reads the script.',
      ]],
      ['What previous papers cannot do', [
        'They cannot tell you what will come this time. Syllabuses change, and a topic that has not been asked for years can return. Treat the map as a way to set priorities, not as a prediction, and still read every unit at least once.',
        'Also check that the papers you are using match your syllabus. The paper code and the exam session are printed on each paper; if the subject name or the units look different from what you were taught, ask a senior or your faculty before relying on it.',
      ]],
    ],
  },
  {
    id: 'sgpa-and-cgpa-explained',
    title: 'SGPA and CGPA explained, with a worked example',
    description: 'What SGPA and CGPA mean, how each is calculated from credits and grade points, a full worked example, and how a backlog or a low grade in a high-credit subject changes the number.',
    intro: 'Your memo shows a grade for every subject and one number for the semester. Here is exactly how that number is produced, so you can work it out yourself and see which subjects move it most.',
    updated: '2026-11-27',
    sections: [
      ['Credits and grade points', [
        'Every subject has credits. Credits say how much the subject weighs: a theory subject usually carries more credits than a lab. Every grade has grade points. The [SGPA calculator](/tools) on this site uses these grade points:',
        { ul: ['O = 10', 'A+ = 9', 'A = 8', 'B+ = 7', 'B = 6', 'C = 5', 'F = 0'] },
        'Check the grade table printed on your own memo or in your regulations. If your scheme uses different letters or points, use those; the method below stays the same.',
      ]],
      ['The SGPA formula', [
        'SGPA is the Semester Grade Point Average. Multiply each subject’s credits by the grade points you earned in it. Add those products. Divide by the total credits of the semester.',
        'SGPA = sum of (credits × grade points) ÷ sum of credits',
      ]],
      ['A worked example', [
        'Suppose a semester has five theory subjects and two labs:',
        { ul: [
          'Subject 1: 3 credits, grade A+ (9). 3 × 9 = 27',
          'Subject 2: 3 credits, grade A (8). 3 × 8 = 24',
          'Subject 3: 3 credits, grade B+ (7). 3 × 7 = 21',
          'Subject 4: 3 credits, grade O (10). 3 × 10 = 30',
          'Subject 5: 3 credits, grade B (6). 3 × 6 = 18',
          'Lab 1: 1 credit, grade O (10). 1 × 10 = 10',
          'Lab 2: 1 credit, grade A+ (9). 1 × 9 = 9',
        ] },
        'Total credits = 17. Total of the products = 139. SGPA = 139 ÷ 17 = 8.18.',
        'Notice what the labs did. Two top grades in labs added only 19 points, because each lab is one credit. The B in a 3-credit subject cost more than both labs gained. High-credit subjects decide your SGPA.',
      ]],
      ['CGPA', [
        'CGPA is the Cumulative Grade Point Average: the same calculation done over every semester so far. Add the credit × grade point products of all semesters and divide by all the credits. It is not the plain average of your SGPAs unless every semester has the same number of credits.',
        'Example: semester 1 had 20 credits with SGPA 8.0 (160 points) and semester 2 had 24 credits with SGPA 7.0 (168 points). CGPA = (160 + 168) ÷ (20 + 24) = 7.45, not 7.5.',
      ]],
      ['What a backlog does', [
        'An F counts as zero grade points for that subject’s credits. In the example above, an F in subject 5 instead of a B removes 18 points: 121 ÷ 17 = 7.12, more than a full point lower. How the SGPA is shown on a memo while a backlog is pending, and how the cleared grade is counted later, is set by your regulations, so read them or ask your exam branch.',
      ]],
      ['Using this to plan', [
        { ul: [
          'List your subjects with their credits at the start of the semester. Give your study time in roughly the same proportion.',
          'Do not ignore one-credit labs. They are usually the easiest top grades, and they still count.',
          'To see what you need, put target grades into the [calculator](/tools) and change one subject at a time.',
        ] },
        'For converting CGPA to a percentage, use the formula your university prints on the memo or in the regulations. Different universities use different conversions, and employers accept the one from your own university.',
      ]],
    ],
  },
  {
    id: 'attendance-75-percent-how-many-classes',
    title: '75% attendance: how many classes can you miss?',
    description: 'The arithmetic behind a 75% attendance rule: how many classes you can still miss, how many you must attend in a row to recover, and worked examples for both.',
    intro: 'Attendance rules are simple percentages, but the question students actually ask is different: how many more classes can I skip, or how many must I sit through to get back above the line? Both have a short formula.',
    updated: '2026-11-27',
    sections: [
      ['The percentage', [
        'Attendance percentage = classes attended ÷ classes held × 100. If 60 classes were held and you attended 48, you are at 48 ÷ 60 = 80%.',
        'The required percentage and how it is counted (per subject or overall, and what happens below it) are set by your college and university. This guide uses 75% because it is the common figure; the [attendance calculator](/tools) lets you change it.',
      ]],
      ['If you are above 75%: classes you can miss', [
        'Let A be the classes you attended and T the classes held. You may miss x more classes as long as A ÷ (T + x) stays at 0.75 or more. Solving that gives:',
        'Classes you can miss = A ÷ 0.75 − T, rounded down.',
        'Example: attended 48 of 60. 48 ÷ 0.75 = 64. 64 − 60 = 4. You can miss the next 4 classes and still be at 48 ÷ 64 = 75%. Miss a fifth and you fall to 73.8%.',
      ]],
      ['If you are below 75%: classes you must attend', [
        'Now you need to attend y classes in a row so that (A + y) ÷ (T + y) reaches 0.75. Solving gives:',
        'Classes to attend = (0.75 × T − A) ÷ 0.25, rounded up. That is the same as 3 × T − 4 × A.',
        'Example: attended 40 of 60, which is 66.7%. 3 × 60 − 4 × 40 = 20. You must attend the next 20 classes without a miss to reach 60 ÷ 80 = 75%.',
        'This is why falling behind is expensive. Every class you are short costs four classes to repair: one to replace it and three more to carry its weight in the larger total.',
      ]],
      ['Planning for the whole semester', [
        'If you know roughly how many classes a subject will have, you can set a budget on day one. With 60 classes planned, 75% means attending 45, so you have 15 absences for the entire semester, including the days you are ill.',
        { ul: [
          'Spend absences late, not early. An absence in week two is the same as one in week twelve, but early ones leave you nothing for emergencies.',
          'Track each subject separately if your college counts them separately. An 85% average can hide one subject at 70%.',
          'Check the register, not your memory. Ask to see your count in the middle of the semester while there is still time to fix it.',
        ] },
      ]],
      ['Medical and other leave', [
        'Many colleges allow some relief for medical or official reasons, with documents and within a limit. Whether it applies, how much and how to apply is decided by your college, so ask your class in-charge or the office before you rely on it. Do not assume it will cover a shortage.',
      ]],
    ],
  },
  {
    id: 'placement-preparation-plan-for-final-year',
    title: 'An 8-week placement preparation plan for final-year students',
    description: 'A week-by-week plan for campus placements: aptitude, reasoning, verbal, technical basics, coding, mock tests and interviews, with what to practise each week and how to measure progress.',
    intro: 'Most mass-hiring tests check the same four things: quantitative aptitude, logical reasoning, verbal ability and basic technical knowledge, followed by coding and an interview. Eight weeks of steady work, about ninety minutes a day, covers all of it.',
    updated: '2026-11-27',
    sections: [
      ['Before you start: take one mock cold', [
        'Sit one full [company mock test](/placements/companies) without preparing. Your score does not matter. What matters is the section-wise breakup: it tells you where your ninety minutes a day should go. Write the four section scores down; you will compare them in week 4 and week 8.',
      ]],
      ['Weeks 1 and 2: aptitude foundations', [
        'Do the topics almost every test draws from first:',
        { ul: [
          '[Percentages](/placements/aptitude/percentages), [ratio and proportion](/placements/aptitude/ratio-proportion) and [averages](/placements/aptitude/averages). The rest of arithmetic is built on these three.',
          '[Profit and loss](/placements/aptitude/profit-loss), [simple interest](/placements/aptitude/simple-interest) and [compound interest](/placements/aptitude/compound-interest).',
          '[Time and work](/placements/aptitude/time-and-work) and [time, speed and distance](/placements/aptitude/speed-distance).',
        ] },
        'For each topic, read the method on the first few questions, then solve the rest with the answers hidden. Speed comes later. In these two weeks, aim only to get them right.',
      ]],
      ['Weeks 3 and 4: reasoning and verbal', [
        'Reasoning rewards practice more than any other section, because the question types repeat exactly.',
        { ul: [
          '[Number series](/placements/reasoning/number-series), [coding-decoding](/placements/reasoning/coding-decoding) and [blood relations](/placements/reasoning/blood-relations).',
          '[Seating arrangement](/placements/reasoning/seating-arrangement), [syllogisms](/placements/reasoning/syllogisms) and [direction sense](/placements/reasoning/direction-sense).',
        ] },
        'For verbal, do a little every day instead of one long session: ten minutes of [reading comprehension](/placements/verbal/reading-comprehension), and one of [error spotting](/placements/verbal/error-spotting), [sentence correction](/placements/verbal/sentence-correction) or [para jumbles](/placements/verbal/para-jumbles). Reading one good article a day in English does more for this section than any word list.',
        'At the end of week 4, take a second full mock and compare the section scores with your first.',
      ]],
      ['Weeks 5 and 6: technical basics and coding', [
        'Pick one programming language and stay with it. Tests and interviewers want one language you can actually write, not four you have seen. Then cover the subjects every fresher interview touches:',
        { ul: [
          'Your language: [C](/placements/technical/c), [C++](/placements/technical/cpp), [Java](/placements/technical/java) or [Python](/placements/technical/python).',
          '[DBMS](/placements/technical/dbms) and basic SQL queries: joins, GROUP BY, keys and normalisation.',
          '[Operating systems](/placements/technical/os): processes, threads, scheduling, deadlock and memory.',
          '[Pseudocode](/placements/technical/pseudocode) questions, which several companies use in place of language-specific ones.',
        ] },
        'For coding, solve two problems a day from the [previous year coding questions](/placements/coding). Start with the easy ones: strings, arrays, simple maths and patterns. Write the full program and run it. Reading a solution does not count.',
      ]],
      ['Week 7: speed and company patterns', [
        'Now switch from learning to timing. Take one sectional mock a day and one full company mock every other day. Read the [company pages](/placements/companies) for the companies visiting your campus: each one lists the reported sections, the number of questions and the time. After each mock, go through every wrong answer and every question you guessed.',
        'Learn to skip. In a timed section, a question that has taken ninety seconds with no progress should be marked and left. Come back if time remains.',
      ]],
      ['Week 8: interviews', [
        { ul: [
          'Write and rehearse your answer to "Tell me about yourself". Keep it under a minute and a half.',
          'Prepare your final-year project properly: what it does, your part in it, one problem you hit and how you solved it.',
          'Go through the [HR questions](/placements/interview-questions/hr) and the [interview questions](/placements/interviews) for your subjects and language.',
          'Read the [interview experiences](/placements/interviews) for your target companies to see how the rounds run.',
        ] },
        'Take a final mock and compare it with week 1. Keep doing one mock every two or three days until your drive, so the format stays familiar.',
      ]],
      ['If you have less than eight weeks', [
        'Halve the plan, do not skip parts of it. Two weeks of aptitude and reasoning together, one week of technical and coding, one week of mocks and interviews. The first mock is still the first step, because it tells you what to cut.',
      ]],
    ],
  },
  {
    id: 'tell-me-about-yourself-for-freshers',
    title: 'How to answer "Tell me about yourself" as a fresher',
    description: 'A three-part structure for the first interview question, what to leave out, a sample answer for a final-year student and how to adapt it for different roles.',
    intro: 'It is almost always the first question, and it is the only one you can prepare word for word. The interviewer is not asking for your life story. They are asking for a one-minute reason to keep listening.',
    updated: '2026-11-27',
    sections: [
      ['What the interviewer is checking', [
        'Three things: whether you can speak clearly for a minute without wandering, what you think is important about yourself, and what they should ask next. The last one matters most. Whatever you mention, they will pick up, so a good answer steers the interview towards what you know well.',
      ]],
      ['The structure: present, proof, purpose', [
        { ol: [
          'Present. Who you are right now: your name, your degree and branch, your college and year. One sentence.',
          'Proof. One or two things you have done that show a skill: a project, an internship, a certification you actually used, something you built or organised. Say what you did and what came of it.',
          'Purpose. Why you are sitting in this interview: what kind of work you want to do and why this role fits.',
        ] },
        'That is all. Sixty to ninety seconds when spoken.',
      ]],
      ['What to leave out', [
        { ul: [
          'Your resume, read aloud. They have it in front of them.',
          'School marks and family details, unless you are asked.',
          'Lists of adjectives such as hardworking, punctual, quick learner. Anyone can say them. Show one with an example instead.',
          'Hobbies, unless one is relevant or leads somewhere interesting. "Listening to music" does not.',
        ] },
      ]],
      ['A sample answer', [
        '"I am Ayesha, a final-year Computer Science student at my college in Hyderabad. Over the last year I have worked mostly in Java and SQL. For my final-year project, my team built an attendance system that reads a class QR code; I wrote the backend and the database, and we tested it with two sections of our department for a month. I also completed a six-week internship where I fixed bugs in a billing application, which taught me how to read code I did not write. I enjoy backend work and I am looking for a role where I can keep building on that, which is why I applied here."',
        'Change every detail to your own. The value of the answer is that each sentence is true and you can talk for five minutes about any part of it.',
      ]],
      ['Adapting it', [
        { ul: [
          'For a service company hiring across roles, show that you learn quickly: mention something you picked up fast and used.',
          'For a role with a named skill, lead your proof with that skill.',
          'If you are from a non-CS branch applying for an IT role, say it plainly and give your reason and your evidence: the language you learned and what you made with it.',
          'If you have no internship, use your project, a lab mini-project or something you built on your own. Small and real beats large and vague.',
        ] },
      ]],
      ['Practise it the right way', [
        'Write it out, then say it aloud until you no longer need the paper, then stop memorising. You want to remember the three parts, not the exact words; a recited answer sounds recited. Record yourself once on your phone and listen for filler words and for how long it runs.',
        'Then prepare for the follow-ups your answer invites. If you mention a project, be ready for "what was the hardest part?". More questions with answers are on the [HR interview questions](/placements/interview-questions/hr) page.',
      ]],
    ],
  },
  {
    id: 'fresher-resume-one-page',
    title: 'A one-page resume for freshers: what goes in and what comes out',
    description: 'How to lay out a one-page fresher resume: the sections in order, how to write project points that say something, common mistakes, and a checklist before you send it.',
    intro: 'A recruiter at a campus drive looks at each resume for a few seconds before deciding. One page, in a predictable order, with your strongest evidence near the top, is what gets read.',
    updated: '2026-11-27',
    sections: [
      ['The sections, in order', [
        { ol: [
          'Header: name, phone, a sensible email address, city, and links to LinkedIn and GitHub if they have something on them.',
          'Education: degree, branch, college, years and your current CGPA or percentage. Then 12th and 10th in one line each.',
          'Skills: languages, databases, tools. Only what you can answer questions on.',
          'Projects: two or three, the best first.',
          'Internship or experience, if any. If it is strong, place it above projects.',
          'Achievements and certifications: a few lines.',
        ] },
        'Leave out the objective paragraph, your photo, date of birth, full address, parents’ names and the signed declaration. None of them helps a recruiter decide, and they push your projects down the page.',
      ]],
      ['Writing a project', [
        'Each project needs four things: a name, the tools, what it does, and what you did. Write two or three points that begin with a verb and end with a result.',
        { ul: [
          'Weak: "Library Management System using Java."',
          'Better: "Library management system (Java, MySQL). Built the issue and return module and the fine calculation; designed 6 tables with foreign keys; tested with 500 sample records."',
        ] },
        'Numbers make a point believable: how many users, records, screens, test cases or percentage improved. If it was a team project, say which part was yours. The interviewer will ask.',
      ]],
      ['The skills section', [
        'Group them: Languages, Databases, Web, Tools. Do not rate yourself with stars or percentages. Do not list a language because you sat through one lab on it. Everything in this section is an invitation to be questioned, and "I only know the basics" about your own resume is a poor moment in an interview.',
      ]],
      ['If you have little to show', [
        { ul: [
          'Turn a lab mini-project into a proper project: extend it, put the code on GitHub and write it up.',
          'Add a relevant course only if you finished it and built something from it.',
          'Include a real responsibility: organising an event, leading a team, teaching juniors. Say what you did and for how many people.',
        ] },
        'A short, honest resume is better than a padded one. Padding is easy to spot and it costs trust.',
      ]],
      ['Formatting', [
        { ul: [
          'One page. One font. Black text. Section headings in bold.',
          'No tables, text boxes or two-column templates for the main content: many companies pass resumes through software that reads plain layouts best.',
          'Dates aligned on the right, newest first.',
          'Save as PDF, named with your name, for example Firstname_Lastname_Resume.pdf.',
        ] },
      ]],
      ['Checklist before you send it', [
        { ul: [
          'Phone number and email are correct. Test the links.',
          'No spelling mistakes. Read it backwards, line by line, or ask a friend.',
          'Every skill and project can survive five minutes of questions.',
          'The CGPA matches your latest memo.',
          'It still fits on one page after the last edit.',
        ] },
        'Once the resume is ready, prepare to talk about it: start with [how to answer "Tell me about yourself"](/guides/tell-me-about-yourself-for-freshers) and the [interview questions by subject](/placements/interviews).',
      ]],
    ],
  },
  {
    id: 'lab-external-and-viva-preparation',
    title: 'How to prepare for a lab external exam and viva',
    description: 'What to revise before a lab external, how to write up and run the experiment on the day, and how to answer viva questions when you are sure, unsure or blank.',
    intro: 'Lab exams feel unpredictable because you draw an experiment by lot and then face questions. In practice they are the most preparable exam of the semester: the list of experiments is fixed and the viva comes from the same list.',
    updated: '2026-11-27',
    sections: [
      ['Know the full list', [
        'Get the experiment list from your record or your [lab manual](/labs) and count them. For each experiment, you should be able to say in one line what it shows or computes. If you cannot, that is the one to revise first.',
        'Manuals differ between colleges and syllabus years, so follow the list your own lab used.',
      ]],
      ['For each experiment, prepare five things', [
        { ol: [
          'Aim: one sentence.',
          'Apparatus or software: what you need and, for circuits, the ranges.',
          'Procedure or algorithm: the steps in order, short.',
          'The core: the circuit diagram, the program or the formula. This you must be able to produce without looking.',
          'Expected result: what the output, graph or reading should look like, so you can tell on the day if something is wrong.',
        ] },
        'For programming labs, do not memorise code line by line. Memorise the logic and write each program once from scratch the week before. Programs you have only read fall apart at the first compile error.',
      ]],
      ['On the day', [
        { ul: [
          'Read the question twice. Lab externals often change one small thing: a different input, an extra condition.',
          'Write the aim, algorithm or circuit and the expected output on paper first. That part earns marks even if execution goes badly.',
          'For programs, build up in small steps and run often. A program that does half the task and runs is worth more than a complete one that does not compile.',
          'For circuits, get the connections checked before you switch on, and take readings in a table with units.',
          'If you are stuck, say so to the examiner clearly and ask whether you may explain your approach. Silence looks worse than a partial answer.',
        ] },
      ]],
      ['The viva', [
        'Questions usually come from three places: the experiment you just did, the theory behind it, and the basics of the subject. Prepare one page of definitions and reasons per experiment. "Why" questions are common: why this component, why this data structure, what happens if this value changes.',
        { ul: [
          'If you know: answer in two or three sentences and stop. Long answers open new questions.',
          'If you partly know: say what you are sure of first, then what you think. "I know that… I believe the reason is…".',
          'If you do not know: say "I am not sure, sir" or "ma’am" once, plainly. Guessing wildly costs more than admitting it.',
        ] },
        'Speak to the examiner, not to the desk. A calm, direct answer to an easy question does more for your marks than a mumbled answer to a hard one.',
      ]],
      ['The record and internals', [
        'Keep your record complete and signed well before the exam. It is checked, and it is the easiest part to get right. If your internal marks are low, the external and viva are where you recover, which is one more reason to prepare every experiment and not gamble on the lot.',
      ]],
    ],
  },
  {
    id: 'aptitude-test-time-management',
    title: 'Time management in placement aptitude tests',
    description: 'How to pace a timed aptitude section: the per-question budget, which questions to attempt first, when to skip, how negative marking changes guessing, and drills that build speed.',
    intro: 'Most students who miss a cut-off knew enough to pass it. They ran out of time on questions they could have solved, because they spent it on ones they could not. Pacing is a separate skill from aptitude, and it can be trained.',
    updated: '2026-11-27',
    sections: [
      ['Work out your budget before you begin', [
        'Divide the minutes by the questions. A section of 20 questions in 25 minutes gives you 75 seconds each. That number is the rule for the whole section. You will finish some in 30 seconds; that surplus pays for the harder ones. You can see each company’s reported sections and timings on the [company pages](/placements/companies).',
        'Check before you start whether sections are timed separately and whether you can go back. In many tests each section has its own clock and closes when it ends, so time saved in one cannot be spent in another.',
      ]],
      ['Three passes', [
        { ol: [
          'First pass: answer everything you can do at once. Read each question, and if you see the method immediately, solve it. If not, mark it and move on within 15 seconds.',
          'Second pass: return to the questions where you knew the method but needed time for the working.',
          'Third pass: with what is left, try the hard ones, or guess where guessing is safe.',
        ] },
        'This order makes sure every easy mark is collected. The worst outcome in a test is an easy last question you never reached.',
      ]],
      ['When to give up on a question', [
        'Set a hard limit: if you have spent double your budget and are not close, leave it. Students resist this because of the time already spent, but that time is gone either way. The only decision is what to do with the next minute.',
      ]],
      ['Guessing and negative marking', [
        'Read the instructions for the marking scheme every time; it differs between companies and changes between years.',
        { ul: [
          'No negative marking: never leave a question blank. In the last minute, fill every unanswered question.',
          'With negative marking: guess only when you can rule out at least two of four options. A blind guess loses marks on average.',
        ] },
      ]],
      ['Saving seconds on the working', [
        { ul: [
          'Use the options. Often it is faster to test the options than to solve from scratch, and approximate arithmetic is enough to pick between them.',
          'Learn the fraction equivalents of common percentages, such as 12.5% = 1/8 and 16.67% = 1/6. They turn long multiplication into one step. Practise on [percentages](/placements/aptitude/percentages).',
          'Know squares up to 30 and tables up to 20 by heart.',
          'Write less. Lay out only the steps you need, neatly enough that you do not misread your own figures.',
        ] },
      ]],
      ['Drills that build speed', [
        { ul: [
          'Timed sets of ten from one topic, at the real per-question budget. Start with [time and work](/placements/aptitude/time-and-work) or [number series](/placements/reasoning/number-series).',
          'One sectional mock a day in the last two weeks, and a full mock every other day.',
          'After each mock, sort your wrong answers into three piles: did not know the method, knew it but was slow, careless error. Fix the biggest pile first.',
        ] },
        'Speed is mostly recognition. The more question types you have seen, the less time you spend deciding how to start. That is what the [8-week plan](/guides/placement-preparation-plan-for-final-year) is built around.',
      ]],
    ],
  },
  {
    id: 'accenture-assessment-guide',
    title: 'Accenture assessment for freshers: behavioural, game-based, technical, coding and communication rounds',
    description: 'What each round of the Accenture fresher assessment looks like (as reported for 2026), what is being measured, and how to prepare for the parts you cannot practise as MCQs: the behavioural questionnaire, the cognitive games and the spoken English test.',
    intro: 'Accenture\'s fresher assessment is unusual: two of its rounds have no right answers to memorise, and one is spoken, not written. Knowing what each round measures removes most of the surprise on the day.',
    updated: '2026-12-01',
    sections: [
      ['The rounds at a glance', [
        'Preparation sites report this structure for the 2026 hiring: a behavioural assessment (about 54 statements in 20 minutes) and a game-based cognitive assessment (3 games in 20 minutes), then a technical MCQ assessment (about 45 questions in 45 minutes) and coding (3 problems in 60 minutes), and finally a communication assessment in spoken English (about 20 tasks in 30 minutes). There is no negative marking, and each round can eliminate you, so a weak round cannot be made up by a strong one.',
        'Patterns change between drives and between on-campus and off-campus hiring, so always read the instructions in your own test invitation.',
      ]],
      ['The behavioural assessment', [
        'You see statements about how you work, such as how you handle deadlines, teamwork, change or pressure, and you choose how much you agree, or which of two statements describes you better. There are no marks for "correct" answers. The results are compared with the behaviours the company looks for in the role.',
        { ul: [
          'Answer honestly and quickly. Overthinking each statement makes your answers inconsistent.',
          'Be consistent. The same idea is often asked several times in different words; contradicting yourself looks worse than any single answer.',
          'Think of yourself at work or in college projects, not at home.',
          'Do not try to pick the "perfect" answer every time. A profile with only extreme answers can look unrealistic.',
        ] },
      ]],
      ['The game-based cognitive assessment', [
        'Instead of aptitude questions, you play short games on screen. They typically measure things like working memory, attention, pattern recognition and quick problem solving. Each game explains its rules and usually has a short practice round before the scored part.',
        { ul: [
          'Read each game\'s instructions fully and use the practice round. Most mistakes come from misunderstanding the rules.',
          'Accuracy usually matters as much as speed. Do not rush into wrong answers.',
          'Take the test on a laptop in a quiet room with a stable connection; some games react badly to lag.',
          'You cannot memorise games, but you can sharpen the same skills: practise [visual reasoning](/placements/reasoning/visual-reasoning), [cube nets](/placements/reasoning/cube-nets) and [number series](/placements/reasoning/number-series) to get used to spotting patterns quickly.',
        ] },
      ]],
      ['The technical assessment', [
        'About 45 multiple-choice questions on four areas. Each is a short topic you can revise in a few days:',
        { ul: [
          '[Pseudocode](/placements/technical/pseudocode): trace loops, conditions and function calls line by line.',
          '[Networking, security and cloud](/placements/technical/networking-security-cloud): OSI layers, common protocols and ports, security threats, cloud service models.',
          '[MS Office and common applications](/placements/technical/ms-office): Excel functions such as SUM, IF, VLOOKUP and COUNTA, Word and PowerPoint features, email and file formats.',
          '[Computer fundamentals](/placements/technical/computer-fundamentals): memory and storage, CPU parts, software types, number systems.',
        ] },
        'Practise all four together in the [Accenture mock tests](/placements/companies/accenture), which follow this section.',
      ]],
      ['Coding', [
        'Three problems in 60 minutes is about 20 minutes each, so they are usually short: arrays, strings, simple maths and conditions. Read all three first and start with the easiest. Make each one pass the sample cases before you try to optimise anything; partial solutions often still score. Practise the [previously asked coding questions](/placements/coding).',
      ]],
      ['The communication assessment', [
        'This is an automated spoken English test. Tasks commonly reported include reading sentences aloud, listening to a sentence and repeating it, putting jumbled phrases into a correct sentence, retelling a short story and answering an open question. It listens for clear pronunciation, a steady pace and complete, correct sentences.',
        { ul: [
          'Use headphones with a microphone and a quiet room.',
          'Speak at a natural, steady pace. Long pauses and very fast speech both lower the score.',
          'If you make a mistake, keep going; do not restart the sentence.',
          'Practise with the [spoken English practice](/placements/written/speaking) page: it reads prompts aloud and lets you record yourself and listen back.',
        ] },
      ]],
    ],
  },
];
