/**
 * More reasoning types listed for TCS NQT (symbols and notations; cubes and paper folding) and
 * Infosys (logical deduction; most logical choice). Generated questions have computed answers;
 * "most logical choice" items are hand-written for this site.
 */
import { int, mcq, numMcq, pick, shuffle } from './lib.mjs';

// ---------- symbols and notations ----------
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
/** Evaluates tokens [n, op, n, op, n, …] with × and ÷ before + and −. Returns null if a division isn't exact. */
function evaluate(tokens) {
  const t = [...tokens];
  for (let i = 1; i < t.length; ) {
    if (t[i] === '×' || t[i] === '÷') {
      if (t[i] === '÷' && (t[i + 1] === 0 || t[i - 1] % t[i + 1] !== 0)) return null;
      t.splice(i - 1, 3, OPS[t[i]](t[i - 1], t[i + 1]));
    } else i += 2;
  }
  let v = t[0];
  for (let i = 1; i < t.length; i += 2) v = OPS[t[i]](v, t[i + 1]);
  return v;
}
const show = (tokens) => tokens.join(' ');
export const symbolsNotations = (r) =>
  pick(r, [
    () => {
      // A full swap of the four signs, then evaluate with BODMAS.
      for (let tries = 0; tries < 80; tries++) {
        const real = ['+', '−', '×', '÷'];
        const code = shuffle(r, real);
        if (code.some((c, i) => c === real[i])) continue;
        const meaning = Object.fromEntries(code.map((c, i) => [c, real[i]])); // printed sign → real operation
        const shown = [int(r, 2, 30), pick(r, real), int(r, 2, 12), pick(r, real), int(r, 2, 12), pick(r, real), int(r, 2, 9)];
        const actual = shown.map((x, i) => (i % 2 ? meaning[x] : x));
        const v = evaluate(actual);
        if (v === null || !Number.isInteger(v) || Math.abs(v) > 500) continue;
        const legend = code.map((c, i) => `'${c}' means '${real[i]}'`).join(', ');
        return numMcq(r, {
          q: `If ${legend}, what is the value of ${show(shown)}?`,
          ans: v,
          near: [evaluate(shown) ?? v + 7, v + 2, v - 3, v + 5, v * 2],
          ex: `Replace each sign by its meaning: ${show(actual)}. Do × and ÷ first, then + and −: the value is ${v}.`,
        });
      }
      throw new Error('no symbol question');
    },
    () => {
      // Which equation becomes true when two signs are interchanged?
      for (let tries = 0; tries < 80; tries++) {
        const [s1, s2] = shuffle(r, ['+', '−', '×', '÷']).slice(0, 2);
        const swap = (x) => (x === s1 ? s2 : x === s2 ? s1 : x);
        const make = () => [int(r, 2, 20), pick(r, ['+', '−', '×', '÷']), int(r, 2, 10), pick(r, ['+', '−', '×', '÷']), int(r, 2, 10)];
        const good = make();
        const gv = evaluate(good.map((x, i) => (i % 2 ? swap(x) : x)));
        if (gv === null || !Number.isInteger(gv) || gv < 0 || !good.some((x, i) => i % 2 && (x === s1 || x === s2))) continue;
        const wrongs = [];
        for (let k = 0; wrongs.length < 3 && k < 60; k++) {
          const w = make();
          const wv = evaluate(w.map((x, i) => (i % 2 ? swap(x) : x)));
          if (wv === null || !Number.isInteger(wv)) continue;
          const claim = wv + pick(r, [1, 2, 3, -1, -2, 4]);
          if (claim >= 0) wrongs.push(`${show(w)} = ${claim}`);
        }
        if (wrongs.length < 3) continue;
        return mcq(r, { q: `If the signs '${s1}' and '${s2}' are interchanged, which of the following equations becomes correct?`, correct: `${show(good)} = ${gv}`, wrong: wrongs, ex: `Interchange '${s1}' and '${s2}' in each option and evaluate (× and ÷ first). In the correct option, ${show(good)} becomes ${show(good.map((x, i) => (i % 2 ? swap(x) : x)))} = ${gv}. In the others, the two sides differ.` });
      }
      throw new Error('no swap question');
    },
    () => {
      // Coded relations: P # Q means P is the father of Q, etc.
      const REL = [['#', 'the father of'], ['@', 'the mother of'], ['$', 'the brother of'], ['%', 'the sister of'], ['&', 'the husband of']];
      const sym = Object.fromEntries(REL);
      const v = pick(r, [
        ['A # B $ C', 'A is the father of C', ['A is the brother of C', 'A is the uncle of C', 'C is the father of A'], 'A is the father of B, and B is the brother of C, so C is also a child of A. A is the father of C.'],
        ['A @ B % C', 'A is the mother of C', ['A is the sister of C', 'A is the aunt of C', 'C is the mother of A'], 'A is the mother of B, and B is the sister of C, so C is also A\'s child. A is the mother of C.'],
        ['A & B @ C', 'A is the father of C', ['A is the brother of C', 'A is the grandfather of C', 'A is the son of C'], 'A is the husband of B, and B is the mother of C, so A is the father of C.'],
        ['A $ B # C', 'A is the uncle of C', ['A is the father of C', 'A is the brother of C', 'A is the grandfather of C'], 'A is the brother of B, and B is the father of C, so A is C\'s father\'s brother: the uncle of C.'],
        ['A % B @ C', 'A is the aunt of C', ['A is the mother of C', 'A is the sister of C', 'A is the grandmother of C'], 'A is the sister of B, and B is the mother of C, so A is C\'s mother\'s sister: the aunt of C.'],
        ['A # B # C', 'A is the grandfather of C', ['A is the father of C', 'A is the uncle of C', 'A is the brother of C'], 'A is the father of B, and B is the father of C, so A is the grandfather of C.'],
      ]);
      const legend = REL.map(([s, m]) => `'P ${s} Q' means P is ${m} Q`).join('; ');
      return mcq(r, { q: `${legend}. If ${v[0]}, which of the following is true?`, correct: v[1], wrong: v[2], ex: v[3] + ` (${v[0].split(' ').filter((x, i) => i % 2).map((s) => `'${s}' = ${sym[s]}`).join(', ')}.)` });
    },
  ])();

// ---------- cubes and paper folding ----------
export const cubesPaperFolding = (r) =>
  pick(r, [
    () => {
      const n = int(r, 3, 8);
      const kind = pick(r, ['three', 'two', 'one', 'none']);
      const ans = { three: 8, two: 12 * (n - 2), one: 6 * (n - 2) ** 2, none: (n - 2) ** 3 }[kind];
      const label = { three: 'exactly three faces painted', two: 'exactly two faces painted', one: 'exactly one face painted', none: 'no face painted' }[kind];
      const rule = { three: 'Only the 8 corner cubes have three painted faces, whatever the size.', two: `Cubes with two painted faces lie along the 12 edges, excluding corners: 12 × (${n} − 2) = ${ans}.`, one: `Cubes with one painted face are in the middle of each of the 6 faces: 6 × (${n} − 2)² = ${ans}.`, none: `Unpainted cubes form the inner cube: (${n} − 2)³ = ${ans}.` }[kind];
      return numMcq(r, { q: `A large cube is painted on all six faces and then cut into ${n ** 3} equal small cubes (${n} along each edge). How many small cubes have ${label}?`, ans, near: [8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3, 6 * n, 12 * n].filter((x) => x !== ans && x > 0), ex: rule });
    },
    () => {
      const n = int(r, 2, 6);
      return numMcq(r, { q: `What is the smallest number of straight cuts needed to divide a cube into ${n ** 3} equal smaller cubes (without moving the pieces between cuts)?`, ans: 3 * (n - 1), near: [n ** 2, 3 * n, n * (n - 1), 2 * n, 3 * n - 1], ex: `You need ${n - 1} cuts in each of the 3 directions: 3 × (${n} − 1) = ${3 * (n - 1)}.` });
    },
    () => {
      const folds = int(r, 1, 4), holes = int(r, 1, 3);
      const ans = holes * 2 ** folds;
      return numMcq(r, { q: `A square sheet of paper is folded in half ${folds} time${folds === 1 ? '' : 's'} (each fold doubles the layers). ${holes === 1 ? 'A hole is' : `${holes} holes are`} then punched through all the layers. How many holes will there be when the sheet is unfolded?`, ans, near: [holes * folds, holes * 2 * folds, ans / 2, ans + holes, holes + folds], ex: `${folds} fold${folds === 1 ? '' : 's'} make 2^${folds} = ${2 ** folds} layers. Each punch goes through every layer: ${holes} × ${2 ** folds} = ${ans} holes.` });
    },
    () => {
      const folds = int(r, 3, 7);
      const t = pick(r, [0.1, 0.2, 0.05]);
      const ans = Math.round(t * 2 ** folds * 100) / 100;
      return numMcq(r, { q: `A sheet of paper ${t} mm thick is folded in half ${folds} times. How thick is the folded stack?`, ans, f: (x) => `${x} mm`, near: [t * folds, t * 2 * folds, ans / 2, ans * 2].map((x) => Math.round(x * 100) / 100), ex: `Each fold doubles the thickness: ${t} × 2^${folds} = ${t} × ${2 ** folds} = ${ans} mm.` });
    },
    () => {
      // Standard dice: opposite faces add up to 7.
      const top = int(r, 1, 6);
      return numMcq(r, { q: `On a standard die, the numbers on opposite faces always add up to 7. If ${top} is on the top face, which number is on the bottom face?`, ans: 7 - top, near: [1, 2, 3, 4, 5, 6].filter((x) => x !== 7 - top && x !== top), ex: `Opposite faces add up to 7, so the bottom face shows 7 − ${top} = ${7 - top}.` });
    },
    () => {
      const a = int(r, 2, 5), b = int(r, 2, 5), c = int(r, 2, 5);
      const ans = (a - 2 > 0 && b - 2 > 0 && c - 2 > 0) ? (a - 2) * (b - 2) * (c - 2) : 0;
      return numMcq(r, { q: `A ${a} × ${b} × ${c} cuboid made of unit cubes is painted on all its outer faces. How many unit cubes have no paint on them?`, ans, near: [a * b * c, (a - 1) * (b - 1) * (c - 1), 8, ans + 2, ans + 1].filter((x) => x !== ans && x >= 0), ex: `The unpainted cubes form the inside block, one layer in from each face: (${a} − 2) × (${b} − 2) × (${c} − 2) = ${ans}.` });
    },
  ])();

// ---------- logical deduction ----------
const PEOPLE = ['Anil', 'Bina', 'Chitra', 'Dev', 'Ekta', 'Firoz', 'Gita'];
const TRAITS = [['taller than', 'shorter than', 'tallest', 'shortest'], ['older than', 'younger than', 'oldest', 'youngest'], ['heavier than', 'lighter than', 'heaviest', 'lightest'], ['richer than', 'poorer than', 'richest', 'poorest']];
export const logicalDeduction = (r) =>
  pick(r, [
    () => {
      // A hidden order; give clues that fix it, ask a question only the full chain answers.
      const [more, less, most, least] = pick(r, TRAITS);
      const names = shuffle(r, PEOPLE).slice(0, 4); // names[0] is the most
      const clues = shuffle(r, [
        `${names[0]} is ${more} ${names[1]}.`,
        `${names[2]} is ${less} ${names[1]}.`,
        `${names[3]} is ${less} ${names[2]}.`,
      ]);
      const askMost = r() < 0.5;
      const ans = askMost ? names[0] : names[3];
      return mcq(r, { q: `${clues.join(' ')} Who is the ${askMost ? most : least}?`, correct: ans, wrong: names.filter((n) => n !== ans), ex: `Put the clues in order: ${names.join(` is ${more} `)}. So ${ans} is the ${askMost ? most : least}.` });
    },
    () => {
      const [more, less] = pick(r, TRAITS);
      const [a, b, c, d] = shuffle(r, PEOPLE).slice(0, 4);
      // a > b, c > b, b > d: a and c are not compared.
      const facts = `${a} is ${more} ${b}. ${c} is ${more} ${b}. ${d} is ${less} ${b}.`;
      return mcq(r, { q: `${facts} Which of the following must be true?`, correct: `${a} is ${more} ${d}.`, wrong: [`${a} is ${more} ${c}.`, `${c} is ${more} ${a}.`, `${d} is ${more} ${c}.`, `${b} is ${more} ${a}.`], ex: `${a} > ${b} > ${d}, so ${a} is ${more} ${d}: this must be true. ${a} and ${c} are both ${more} ${b}, but they are never compared with each other, so neither "${a} > ${c}" nor "${c} > ${a}" must be true. And ${d} is ${less} ${b}, who is ${less} ${c}, so "${d} is ${more} ${c}" is false.` });
    },
    () => {
      const S = pick(r, [
        ['it rains', 'the match is cancelled'], ['the server is down', 'the website does not load'], ['a student scores above 90', 'the student gets a scholarship'],
        ['the alarm rings', 'the office is evacuated'], ['the shop is open', 'the lights are on'], ['a train is late', 'passengers are informed by SMS'],
      ]);
      const [p, q] = S;
      const neg = (x) => x.replace(/ does not load/, ' loads').replace(/ is /, ' is not ').replace(/ does not /, ' does ').replace(/ gets /, ' does not get ').replace(/ rings/, ' does not ring').replace(/ are /, ' are not ').replace(/ scores above/, ' does not score above').replace(/ rains/, ' does not rain');
      const cap = (x) => x[0].toUpperCase() + x.slice(1);
      const kind = pick(r, ['ponens', 'tollens']);
      if (kind === 'ponens') {
        return mcq(r, { q: `Statement: If ${p}, ${q}. Fact: ${cap(p)}. Which conclusion follows?`, correct: `${cap(q)}.`, wrong: [`${cap(neg(q))}.`, 'Nothing can be concluded.', `${cap(neg(p))}.`], ex: `"If P, then Q" with P true means Q must be true. Here P is "${p}", so "${q}" follows.` });
      }
      return mcq(r, { q: `Statement: If ${p}, ${q}. Fact: ${cap(neg(q))}. Which conclusion follows?`, correct: `${cap(neg(p))}.`, wrong: [`${cap(p)}.`, 'Nothing can be concluded.', `${cap(q)}.`], ex: `"If P, then Q" also means "if not Q, then not P". Q ("${q}") is false, so P ("${p}") must be false too.` });
    },
    () => {
      // Affirming the consequent: Q is true, but that says nothing certain about P.
      const [rule, fact, p, notP] = pick(r, [
        ['If it rains, the ground gets wet.', 'The ground is wet.', 'It rained.', 'It did not rain.'],
        ['If a shape is a square, it has four sides.', 'A shape has four sides.', 'The shape is a square.', 'The shape is not a square.'],
        ['If a person is in Hyderabad, they are in India.', 'Sameer is in India.', 'Sameer is in Hyderabad.', 'Sameer is not in Hyderabad.'],
        ['If a plant gets no water, it wilts.', 'The plant has wilted.', 'The plant got no water.', 'The plant got enough water.'],
        ['If the fuse blows, the lights go off.', 'The lights are off.', 'The fuse has blown.', 'The fuse has not blown.'],
      ]);
      return mcq(r, { q: `Statement: ${rule} Fact: ${fact} Which conclusion follows?`, correct: 'Nothing definite can be concluded.', wrong: [p, notP, 'The statement must be false.'], ex: `"If P, then Q" does not mean "if Q, then P". The fact (Q) can be true for other reasons, so neither "${p}" nor "${notP}" is certain. (This mistake is called affirming the consequent.)` });
    },
  ])();

// ---------- most logical choice (hand-written) ----------
/** [situation and question, best answer, wrong, wrong, wrong, why] */
const MLC = [
  ['A company finds that most customer complaints come in after a new software update. What is the most logical first step?', 'Review the update for changes that could be causing the problems', 'Stop all future updates permanently', 'Ignore the complaints, as customers always complain after changes', 'Offer every customer a refund immediately', 'The complaints started after the update, so checking the update is the direct, reasonable first step. The others are extreme or ignore the evidence.'],
  ['Attendance in a college\'s 8 a.m. lectures is much lower than in later lectures. Which conclusion is most logical?', 'The early time is likely one reason for the low attendance', 'Students do not like the subjects taught at 8 a.m.', 'All students are lazy', 'The 8 a.m. teachers are worse than others', 'The only difference given is the time, so the time is the most reasonable explanation. The others assume facts not given.'],
  ['A shop\'s sales fell sharply in the month a new supermarket opened next door. What is the most likely reason?', 'Some customers started shopping at the new supermarket', 'The shop\'s products became worse that month', 'People stopped buying groceries', 'The shop raised all its prices', 'The new competitor is the change that coincides with the fall, so it is the most likely cause.'],
  ['A student scores well in every mock test but performs poorly in the final exam. Which is the most reasonable explanation?', 'Exam pressure or a different paper pattern affected the student', 'The student cheated in all the mock tests', 'Mock tests are always useless', 'The final exam was marked wrongly', 'A gap between practice and the real exam is commonly due to pressure or a different pattern. The others are extreme claims with no evidence.'],
  ['Statement: "Our new app has a 4.8 rating from 10 users." What is the main weakness of using this to claim the app is excellent?', 'Ten users are too few to judge the app reliably', 'Ratings are never useful', 'A 4.8 rating is low', 'Apps should not have ratings', 'A very small sample may not represent most users, so the claim is weak.'],
  ['A city plans to reduce traffic jams. Which measure is most likely to help in the long run?', 'Improving public transport so fewer people need to drive', 'Banning all cars from the city', 'Asking people to stay at home', 'Removing traffic signals', 'Better public transport reduces the number of cars without unrealistic bans. The others are impractical or would make things worse.'],
  ['Statement: All employees who completed the training passed the test. Ravi passed the test. Which conclusion is most logical?', 'Ravi may or may not have completed the training', 'Ravi definitely completed the training', 'Ravi did not complete the training', 'The training is useless', 'The statement says trained employees passed; it does not say only trained employees passed. So we cannot be sure about Ravi.'],
  ['A team keeps missing deadlines because tasks are not clearly assigned. What is the best course of action?', 'Assign each task to a named person with a due date', 'Hire twice as many people', 'Remove all deadlines', 'Blame the most junior member', 'The stated cause is unclear ownership, so making ownership clear fixes the cause directly.'],
  ['Argument: "We should ban mobile phones in classrooms because they distract students." Which of these, if true, most strengthens the argument?', 'Studies show students who use phones in class score lower', 'Phones are expensive', 'Some teachers also use phones', 'Phones have good cameras', 'Evidence that phones reduce performance directly supports the claim that they distract students.'],
  ['Argument: "Online classes are as effective as classroom teaching." Which of these, if true, most weakens the argument?', 'Students in online classes scored much lower in the same exam', 'Online classes are cheaper', 'Many students own laptops', 'Some teachers prefer online classes', 'Lower scores in the same exam is direct evidence against equal effectiveness.'],
  ['A factory\'s machine breaks down every few weeks, stopping production for a day each time. What is the most sensible solution?', 'Schedule regular maintenance to prevent breakdowns', 'Run the machine faster to make up the lost time', 'Wait until it breaks completely, then buy a new one', 'Stop recording breakdowns', 'Preventive maintenance addresses the repeated breakdowns. Running it harder would likely make things worse.'],
  ['Statement: "Since the new manager joined, sales have increased." Which assumption does this statement make if it claims the manager caused the increase?', 'No other important factor changed during the same period', 'The manager works long hours', 'Sales always increase', 'The old manager was dishonest', 'To credit the manager, we must assume nothing else (season, market, prices) explains the rise.'],
  ['A website is very slow during exam result days but normal otherwise. What is the most likely cause?', 'Too many visitors at the same time', 'The website\'s design is ugly', 'Users have slow phones on those days only', 'The results are wrong', 'The slowness happens only when many people visit at once, which points to heavy traffic.'],
  ['Notice: "Only employees with an ID card may enter the server room." Priya entered the server room. Which conclusion is most logical, if the rule was followed?', 'Priya is an employee with an ID card', 'Priya is the manager', 'Priya does not have an ID card', 'The server room has no door', 'If the rule was followed, anyone who entered must be an employee with an ID card.'],
  ['A college wants more students to use its library. Which step is most likely to work?', 'Extend opening hours and add quiet study spaces', 'Make library visits compulsory and fine absentees', 'Close the library on weekdays', 'Remove old books without replacing them', 'Making the library more convenient and comfortable encourages use; punishment and closures do not.'],
  ['Statement: Some engineers are artists. All artists are creative. Which conclusion follows?', 'Some engineers are creative', 'All engineers are creative', 'No engineer is creative', 'All creative people are engineers', 'The engineers who are artists are creative, so at least some engineers are creative. Nothing is said about all engineers.'],
  ['A delivery company receives many complaints about late deliveries in one area only. What should it do first?', 'Check the routes and staffing in that area', 'Stop delivering to every area', 'Raise prices everywhere', 'Ignore the area as it is small', 'The problem is limited to one area, so investigating that area is the logical first step.'],
  ['Argument: "Everyone should learn to code because coding jobs pay well." What is the main flaw in this argument?', 'Not everyone wants or needs a coding job', 'Coding jobs do not pay well', 'Coding is easy', 'Learning is never useful', 'The argument assumes that a benefit for some (high pay) applies to everyone, which does not follow.'],
  ['A survey asks only people at a gym whether they exercise regularly, and 95% say yes. What is wrong with concluding that 95% of the city exercises regularly?', 'People at a gym are not typical of the whole city', 'Surveys are always wrong', '95% is too high a number', 'Gyms are expensive', 'The sample was chosen from people very likely to exercise, so it does not represent the city.'],
  ['A project is behind schedule and the deadline cannot move. Which action is most reasonable?', 'Focus on the most important features and postpone the rest', 'Add features to impress the client', 'Stop testing to save time', 'Tell the client nothing until the deadline', 'Prioritising the key features meets the deadline with a working product. Skipping testing or hiding the delay creates bigger problems.'],
  ['If every member of a club is a student, and Arjun is not a student, which conclusion is certain?', 'Arjun is not a member of the club', 'Arjun is a member of the club', 'Arjun may be a member of the club', 'The club has no members', 'Every member is a student; Arjun is not a student, so he cannot be a member.'],
  ['A restaurant gets good reviews for food but poor reviews for waiting time. What is the best way to improve its overall rating?', 'Find ways to serve customers faster', 'Change the entire menu', 'Remove the review page', 'Increase prices', 'The weak point is waiting time, so improving speed targets the problem without risking what customers already like.'],
  ['Statement: "Most successful people wake up early." Which conclusion is most logical?', 'Waking up early may be a habit common among successful people', 'Waking up early guarantees success', 'Everyone who wakes up late will fail', 'Successful people never sleep', 'The statement shows a common habit, not a cause. It does not guarantee success or failure.'],
  ['A new rule says laptops must be locked when unattended. Several data leaks happened from unlocked laptops last year. What is the purpose of the rule?', 'To reduce the risk of data leaks from unattended laptops', 'To make employees work longer', 'To stop people using laptops', 'To save electricity', 'The rule directly addresses the cause of last year\'s leaks.'],
];
export const mostLogicalChoice = (r) => {
  const [q, c, a, b, d, ex] = pick(r, MLC);
  return mcq(r, { q, correct: c, wrong: [a, b, d], ex });
};
export const MLC_COUNT = MLC.length;
