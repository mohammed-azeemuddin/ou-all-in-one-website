/**
 * Reasoning types on the Wipro list: selection / decision tables (eligibility rules) and logical
 * word sequence (dictionary order and meaningful order). Decision answers are computed from the
 * rules; meaningful-order sets are hand-written for this site.
 */
import { int, mcq, pick, shuffle } from './lib.mjs';

// ---------- selection / decision tables ----------
const OUTCOMES = ['Selected', 'Not selected', 'Refer to the HR Head', 'Refer to the Technical Lead'];
const PEOPLE = [['Ravi Kumar', 'He'], ['Sana Fatima', 'She'], ['Arjun Rao', 'He'], ['Meera Iyer', 'She'], ['Imran Khan', 'He'], ['Divya Reddy', 'She'], ['Kiran Shetty', 'He'], ['Ayesha Begum', 'She']];
export const decisionTables = (r) => {
  const minPct = pick(r, [60, 65, 70]), minAge = 21, maxAge = pick(r, [26, 27, 28]), minTest = pick(r, [50, 55, 60]);
  const rules = `A company is selecting graduate trainees. A candidate must:
(i) have at least ${minPct}% marks in graduation;
(ii) be between ${minAge} and ${maxAge} years old (both included);
(iii) score at least ${minTest} marks in the online test.
However: if a candidate meets all the conditions except (i) but has at least ${minPct - 5}% in post-graduation, refer the case to the HR Head. If a candidate meets all the conditions except (iii) but has at least two years of work experience, refer the case to the Technical Lead.`;
  const target = pick(r, OUTCOMES);
  const [name, he] = pick(r, PEOPLE);
  // Build a candidate that leads to `target`.
  let pct = int(r, minPct, 90), age = int(r, minAge, maxAge), test = int(r, minTest, 95), pg = null, exp = 0;
  if (target === 'Not selected') {
    const fail = pick(r, ['age', 'pct', 'test']);
    if (fail === 'age') age = pick(r, [minAge - 1, maxAge + 1, maxAge + 2]);
    if (fail === 'pct') { pct = int(r, minPct - 10, minPct - 1); pg = r() < 0.5 ? int(r, minPct - 12, minPct - 6) : null; }
    if (fail === 'test') { test = int(r, minTest - 15, minTest - 1); exp = r() < 0.5 ? 1 : 0; }
  }
  if (target === 'Refer to the HR Head') { pct = int(r, minPct - 8, minPct - 1); pg = int(r, minPct - 5, 85); }
  if (target === 'Refer to the Technical Lead') { test = int(r, minTest - 12, minTest - 1); exp = int(r, 2, 4); }
  const c = [`${name} scored ${pct}% in graduation`];
  if (pg !== null) c.push(`${pg}% in post-graduation`);
  c.push(`is ${age} years old`, `scored ${test} marks in the online test`);
  if (exp) c.push(`has ${exp} year${exp === 1 ? '' : 's'} of work experience`);
  const desc = `${c.slice(0, -1).join(', ')} and ${c[c.length - 1]}.`;
  // Work out the decision from the rules (this is the answer, independent of how the candidate was built).
  const ok1 = pct >= minPct, ok2 = age >= minAge && age <= maxAge, ok3 = test >= minTest;
  let decision;
  if (ok1 && ok2 && ok3) decision = 'Selected';
  else if (!ok1 && ok2 && ok3 && pg !== null && pg >= minPct - 5) decision = 'Refer to the HR Head';
  else if (ok1 && ok2 && !ok3 && exp >= 2) decision = 'Refer to the Technical Lead';
  else decision = 'Not selected';
  const checks = [`(i) ${pct}% ${ok1 ? '≥' : '<'} ${minPct}%: ${ok1 ? 'met' : 'not met'}`, `(ii) age ${age}: ${ok2 ? 'met' : 'not met'}`, `(iii) ${test} marks ${ok3 ? '≥' : '<'} ${minTest}: ${ok3 ? 'met' : 'not met'}`];
  const why = decision === 'Selected' ? 'All three conditions are met.'
    : decision === 'Refer to the HR Head' ? `Only (i) fails, and ${he.toLowerCase()} has ${pg}% (at least ${minPct - 5}%) in post-graduation.`
    : decision === 'Refer to the Technical Lead' ? `Only (iii) fails, and ${he.toLowerCase()} has ${exp} years of experience.`
    : !ok2 ? 'The age condition fails, and no exception covers age.' : 'A condition fails and neither exception applies.';
  return { q: `${rules}\n\n${desc} What should be done?`, options: OUTCOMES, a: OUTCOMES.indexOf(decision), ex: `Check each condition: ${checks.join('; ')}. ${why} Decision: ${decision}.` };
};

// ---------- logical word sequence ----------
const ORDERS = [
  [['Seed', 'Plant', 'Tree', 'Fruit'], 'growth from seed to fruit'],
  [['Infant', 'Child', 'Teenager', 'Adult'], 'stages of life'],
  [['Letter', 'Word', 'Sentence', 'Paragraph'], 'from smallest to largest unit of writing'],
  [['Village', 'District', 'State', 'Country'], 'from smallest to largest area'],
  [['Admission', 'Classes', 'Examination', 'Result'], 'order of events in a course'],
  [['Plan', 'Design', 'Build', 'Test'], 'steps of making software'],
  [['Wake up', 'Bathe', 'Breakfast', 'Office'], 'a morning routine'],
  [['Ore', 'Metal', 'Sheet', 'Car'], 'from raw material to product'],
  [['Cotton', 'Thread', 'Cloth', 'Shirt'], 'from raw material to product'],
  [['Second', 'Minute', 'Hour', 'Day'], 'from shortest to longest time'],
  [['Interview', 'Selection', 'Joining', 'Training'], 'steps of getting a job'],
  [['Cloud', 'Rain', 'River', 'Sea'], 'path of water'],
  [['Order', 'Payment', 'Dispatch', 'Delivery'], 'steps of an online purchase'],
  [['Flower', 'Bud', 'Fruit', 'Seed'], 'order in a plant\'s life', [1, 0, 2, 3]],
  [['Foundation', 'Walls', 'Roof', 'Painting'], 'steps of building a house'],
  [['Wheat', 'Flour', 'Dough', 'Bread'], 'steps of making bread'],
];
const WORDS = ['Career', 'Carrier', 'Cartoon', 'Carton', 'Capital', 'Captain', 'Capture', 'Canteen', 'Candle', 'Cancel', 'Banner', 'Banana', 'Bandit', 'Balance', 'Ballot', 'Signal', 'Silent', 'Silver', 'Simple', 'Sister', 'Market', 'Marble', 'Margin', 'Marine', 'Master', 'Parcel', 'Parent', 'Pardon', 'Parrot', 'Partner'];
export const logicalWordSequence = (r) =>
  pick(r, [
    () => {
      const [words, how, fix] = pick(r, ORDERS);
      const correctOrder = fix ? fix.map((i) => words[i]) : words;
      const shown = shuffle(r, words);
      const num = (w) => shown.indexOf(w) + 1;
      const right = correctOrder.map(num).join(', ');
      const wrong = [];
      while (wrong.length < 3) { const p = shuffle(r, [1, 2, 3, 4]).join(', '); if (p !== right && !wrong.includes(p)) wrong.push(p); }
      return mcq(r, { q: `Arrange the words in a meaningful order:\n${shown.map((w, i) => `${i + 1}. ${w}`).join('  ')}`, correct: right, wrong, ex: `The logical order is ${correctOrder.join(' → ')} (${how}), which is ${right}.` });
    },
    () => {
      const group = pick(r, [WORDS.slice(0, 10), WORDS.slice(10, 15), WORDS.slice(15, 20), WORDS.slice(20, 25), WORDS.slice(25, 30)]);
      const shown = shuffle(r, group).slice(0, 5);
      const sorted = [...shown].sort((a, b) => a.localeCompare(b, 'en'));
      const k = int(r, 1, 5);
      const ord = ['first', 'second', 'third', 'fourth', 'fifth'][k - 1];
      return mcq(r, { q: `Which word comes ${ord} when these are arranged in dictionary order?\n${shown.join(', ')}`, correct: sorted[k - 1], wrong: shown.filter((w) => w !== sorted[k - 1]), ex: `In dictionary order: ${sorted.join(', ')}. Compare letter by letter until the words differ. The ${ord} word is ${sorted[k - 1]}.` });
    },
  ])();
