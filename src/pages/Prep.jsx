/**
 * Placement prep: sections (aptitude, reasoning, verbal, technical), programming and AI topics,
 * company-wise preparation, practice pages and timed mock tests. Data comes from
 * /data/placements (built by scripts/build-placements.mjs).
 */
import { cloneElement, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Navigate, useParams, useSearchParams } from 'react-router-dom';
import { Link } from '../components/Link';
import { logoSize } from '../lib/imageSize';

import ItemList from '../components/ItemList';
import { Empty, Faq, PageHero, PromoPair, Reveal, useTitle, YouTubeCard } from '../components/ui';
import { YOUTUBE_INFOSYS_CODING_URL } from '../lib/courses';
import { FAQ } from '../lib/faq';
import { answer, companyStats, groupStats, mockStats, recordMock, resetAll, resetTopic, TARGET, topicDone, useProgress } from '../lib/progress';
import { track } from '../lib/track';
import { MULTI_VIDEO_NOTE, NQT_LESSONS, NQT_OVERVIEW } from '../lib/videos';
import { Rich } from '../lib/rich';

// The code editor (CodeMirror) is large, so it downloads only on pages where you write code.

/** Links under a company's written guide (same list as READ_NEXT in scripts/prerender.mjs). */
const READ_NEXT = [
  ['/guides/tell-me-about-yourself-for-freshers', 'Tell me about yourself: a guide for freshers'],
  ['/guides/aptitude-test-time-management', 'Time management in an aptitude test'],
  ['/placements/interview-questions/oop', 'OOP interview questions with answers'],
  ['/placements/interview-questions/dbms', 'DBMS interview questions with answers'],
  ['/placements/interview-questions/hr', 'HR interview questions with answers'],
  ['/placements/coding', 'Previous year coding questions'],
];

const CodeRunner = lazy(() => import('../components/CodeRunner'));
function Runner(props) {
  return (
    <Suspense fallback={<p className="muted small">Loading the code editor…</p>}>
      <CodeRunner {...props} />
    </Suspense>
  );
}

const BASE = '/data/placements';
const cache = new Map();
function getJson(path) {
  if (!cache.has(path)) cache.set(path, fetch(`${BASE}/${path}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))));
  return cache.get(path);
}
function useJson(path) {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    let live = true;
    setState({ data: null, error: null });
    getJson(path).then((data) => live && setState({ data, error: null }), (error) => live && setState({ data: null, error }));
    return () => {
      live = false;
    };
  }, [path]);
  return state;
}
function Bar({ pct, label, done }) {
  return (
    <div className={`bar ${done ? 'done' : ''}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <i style={{ width: `${Math.min(100, pct)}%` }} />
    </div>
  );
}

/** Company logo (official mark in /img/companies), falling back to initials. */
export function CompanyLogo({ c, size = 48 }) {
  const [failed, setFailed] = useState(false);
  if (!c.logo || failed) return <span className="company-ico" style={{ width: size, height: size }} aria-hidden="true">{c.name.slice(0, 2).toUpperCase()}</span>;
  return (
    <span className="company-logo" style={{ width: Math.round(size * 1.9), height: size }}>
      <img src={c.logo} alt={`${c.name} logo`} loading="lazy" {...logoSize(c.logo)} onError={() => setFailed(true)} />
    </span>
  );
}

const TOPIC_BADGE = { c: 'C', cpp: 'C++', java: 'J', python: 'Py', genai: 'GA', dbms: 'DB', os: 'OS', ai: 'AI', 'networking-security-cloud': 'NW', 'ms-office': 'MO', pseudocode: 'PC' };
const ICON = { aptitude: '🧮', reasoning: '🧩', verbal: '📝', technical: '💻', c: '🅲', cpp: '➕', java: '☕', python: '🐍', ai: '🤖', genai: '✨' };
const findGroup = (index, id) => index.sections.find((s) => s.id === id) ?? index.languages?.find((l) => l.id === id);

function Loading() {
  return (
    <div className="viewer-loading static">
      <span className="spinner" /> Loading…
    </div>
  );
}
function Failed() {
  return <Empty title="Couldn't load this page" body="Check your connection and try again." action={<button className="btn btn-small" onClick={() => location.reload()}>Try again</button>} />;
}

function MockCard({ m }) {
  const p = useProgress();
  const st = mockStats(p, m.id);
  return (
    <Link to={`/placements/mock/${m.id}`} className={`mock-card ${st.taken ? 'is-taken' : ''}`}>
      <span className="mock-num">{m.title.match(/(\d+)$/)?.[1]}</span>
      <div>
        <b>{m.title}</b>
        <small className="muted">
          {m.questions} questions · {m.minutes} min{m.sections.length > 1 ? ` · ${m.sections.length} sections` : ''}
        </small>
        {m.nextLabel ? <small className="muted">then {m.nextLabel}</small> : null}
        {st.taken ? <small className="pill pill-accent">Taken {st.taken}× · best {st.best.s}/{st.best.n}</small> : <small className="pill">Not taken yet</small>}
      </div>
      <span className="row-go" aria-hidden="true">→</span>
    </Link>
  );
}

function GroupMini({ g, p }) {
  const gs = groupStats(p, g);
  return (
    <span className="mini">
      <Bar pct={gs.pct} label={`${g.title} progress`} done={gs.pct >= 100} />
      <small className="muted">{gs.topicsDone}/{gs.topics} topics done · {gs.mocksTaken}/{gs.mocks} mocks taken</small>
    </span>
  );
}

function CompanyMini({ c, p }) {
  const cs = companyStats(p, c);
  return <small className="muted company-mini">{cs.mocksTaken}/{cs.mocks} mocks taken · {cs.solved} questions solved</small>;
}

function CompanyProgress({ c, p }) {
  const cs = companyStats(p, c);
  const items = [
    cs.asked ? ['Previously asked', cs.asked, `/placements/asked/${c.id}`] : null,
    cs.practice ? ['Practice set', cs.practice, `/placements/practice/${c.id}`] : null,
  ].filter(Boolean);
  return (
    <div className="panel stat-panel company-progress">
      <div><b>{cs.mocksTaken}/{cs.mocks}</b><small className="muted">mock tests taken{cs.attempts > cs.mocksTaken ? ` (${cs.attempts} attempts)` : ''}</small></div>
      <div><b>{cs.solved}</b><small className="muted">questions solved{cs.inMocks ? ` (${cs.inMocks} in mocks)` : ''}</small></div>
      {items.map(([label, t, href]) => (
        <Link key={label} to={href} className="stat-link">
          <b>{Math.min(t.answered, t.target)}/{t.target}</b>
          <small className="muted">{label}{t.done ? ' ✓' : ''}</small>
          <Bar pct={t.pct} label={`${label} progress`} done={t.done} />
        </Link>
      ))}
    </div>
  );
}

/** Slim "your progress" strip: nothing until the student starts, then one scrollable row of chips. */
function ProgressSummary({ data, p }) {
  let groups = [...data.sections, ...(data.languages ?? [])].map((g) => [g, groupStats(p, g)]).filter(([, s]) => s.answered || s.mocksTaken);
  const companies = data.companies.map((c) => [c, companyStats(p, c)]).filter(([, s]) => s.solved || s.mocksTaken);
  const empty = !groups.length && !companies.length;
  // Nothing started yet: show the four main sections at 0% as a placeholder.
  if (empty) groups = data.sections.map((g) => [g, groupStats(p, g)]);
  return (
    <div className={`mini-progress ${empty ? 'is-empty' : ''}`} title={empty ? 'Start practising and your progress shows here. Saved in this browser.' : undefined}>
      <span className="mini-progress-label">Your progress</span>
      <div className="mini-progress-chips">
        {companies.map(([c, s]) => (
          <Link key={c.id} to={`/placements/companies/${c.id}`} className="mp-chip">
            <b>{c.name}</b> {s.mocksTaken}/{s.mocks} mocks
            <Bar pct={Math.round((s.mocksTaken / s.mocks) * 100)} label={`${c.name} mocks`} done={s.mocksTaken === s.mocks} />
          </Link>
        ))}
        {groups.map(([g, s]) => (
          <Link key={g.id} to={`/placements/${g.id}`} className="mp-chip">
            <b>{g.short ?? g.title}</b> {s.pct}%
            <Bar pct={s.pct} label={`${g.title} progress`} done={s.pct >= 100} />
          </Link>
        ))}
      </div>
      {empty ? null : <button className="link-btn muted small" onClick={() => { if (confirm('Clear all your saved progress on this device?')) resetAll(); }}>Reset</button>}
    </div>
  );
}

/** /placements */
export function PrepHub() {
  useTitle('Placement preparation');
  const { data, error } = useJson('index.json');
  const p = useProgress();
  return (
    <>
      <PageHero eyebrow="Placements and Interviews" title="Free placement preparation" sub="A free placement preparation course for freshers: aptitude, reasoning, verbal and technical practice with worked answers, previous year company questions, interview experiences and timed mock tests for TCS, Infosys, Wipro, Accenture and more." art="/img/interview2.png" />
      <section className="section">
        <div className="wrap">
          <PromoPair place="hub-top" className="tg-top" />
          {error ? <Failed /> : !data ? <Loading /> : (
            <>
              <ProgressSummary data={data} p={p} />
              <Reveal as="h2" className="section-title">Company-wise preparation</Reveal>
              <p className="muted narrow-left">Mock tests built on each company's reported test pattern, with tips and coding practice. Patterns change between drives, so always check your invitation.</p>
              <div className="course-grid company-grid">
                {data.companies.map((c) => (
                  <Link key={c.id} to={`/placements/companies/${c.id}`} className="course-tile">
                    <CompanyLogo c={c} />
                    <span className="grow">
                      <b>{c.name}</b>
                      <CompanyMini c={c} p={p} />
                    </span>
                    <span className="row-go" aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              <Reveal as="h2" className="section-title spaced">Coding practice</Reveal>
              <Link to="/placements/coding" className="mock-card coding-hub">
                <span className="mock-num" aria-hidden="true">{'</>'}</span>
                <div>
                  <b>Previously asked coding questions</b>
                  <small className="muted">{data.coding.length} coding questions reported from TCS, Infosys, Wipro, Accenture and more, with the companies that asked them</small>
                </div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
              <Reveal as="h2" className="section-title spaced">Interview preparation</Reveal>
              <Link to="/placements/interviews" className="mock-card coding-hub">
                <span className="mock-num" aria-hidden="true">?</span>
                <div>
                  <b>Interview experiences and questions</b>
                  <small className="muted">What {data.interviews.companies.length} companies asked in recent interviews, and {data.interviews.subjects.reduce((a, s) => a + s.count, 0)} answered questions on HR, OOP, Java, Python, DBMS, SQL, OS, networks and Gen AI</small>
                </div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
              <Reveal as="h2" className="section-title spaced">Practise by section</Reveal>
              <div className="prep-grid">
                {data.sections.map((s, i) => (
                  <Reveal key={s.id} delay={i * 60}>
                    <Link to={`/placements/${s.id}`} className="card pad prep-card">
                      <span className="feature-ico" aria-hidden="true">{ICON[s.id]}</span>
                      <h3>{s.title}</h3>
                      <p className="muted">{s.blurb}</p>
                      <GroupMini g={s} p={p} />
                      <span className="card-cta">{s.topics.reduce((a, t) => a + t.count, 0)} questions · {s.mocks.length} mock tests <span aria-hidden="true">→</span></span>
                    </Link>
                  </Reveal>
                ))}
              </div>

              {data.languages?.length > 0 && <>
              <Reveal as="h2" className="section-title spaced">Programming and AI</Reveal>
              <div className="course-grid big">
                {data.languages.map((l) => (
                  <Link key={l.id} to={`/placements/${l.id}`} className="course-tile">
                    <span className="course-ico" aria-hidden="true">{ICON[l.id]}</span>
                    <span>
                      <b>{l.title}</b>
                      <small className="muted">{l.topics.reduce((a, t) => a + t.count, 0)} questions · {groupStats(p, l).mocksTaken}/{l.mocks.length} mocks taken</small>
                      <Bar pct={groupStats(p, l).pct} label={`${l.title} progress`} done={groupStats(p, l).pct >= 100} />
                    </span>
                    <span className="row-go" aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              </>}

              <p className="muted small spaced-top">All questions on this site are written for OU All In One. Code-output answers are checked by running the code.</p>
            </>
          )}

          <Reveal as="h2" className="section-title spaced">Jobs and internships</Reveal>
          <p className="muted narrow-left">Job and internship openings for freshers are posted on our Telegram channel, telegram.me/ouallinone, as they come.</p>
          <PromoPair place="hub-jobs" className="tg-top" />
          <div className="narrow-left">
            <ItemList collection="jobs" noun="listings" hideEmpty />
          </div>
          <Faq items={FAQ.placements} heading="Placement preparation: common questions" />
        </div>
      </section>
    </>
  );
}

/** /placements/:group  (aptitude, reasoning, verbal, technical, c, cpp, java, python, ai, genai) */
export function PrepGroup() {
  const { group } = useParams();
  const { data, error } = useJson('index.json');
  const p = useProgress();
  const g = data ? findGroup(data, group) : null;
  useTitle(g?.title ?? 'Placement preparation');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (!g) return <Empty title="Section not found" action={<Link className="btn btn-small" to="/placements">All sections</Link>} />;
  const total = g.topics.reduce((a, t) => a + t.count, 0);
  const gs = groupStats(p, g);
  return (
    <>
      <PageHero eyebrow={<Link to="/placements">← Placements</Link>} title={g.title} sub={`${g.blurb} ${total} practice questions and ${g.mocks.length} timed mock tests.`} />
      <section className="section tight progress-strip">
        <div className="wrap">
          <div className="panel stat-panel">
            <div><b>{gs.topicsDone}/{gs.topics}</b><small className="muted">topics done</small></div>
            <div><b>{gs.pct}%</b><small className="muted">of questions answered</small></div>
            <div><b>{gs.mocksTaken}/{gs.mocks}</b><small className="muted">mock tests taken</small></div>
            <Bar pct={gs.pct} label={`${g.title} progress`} done={gs.pct >= 100} />
            <p className="muted small">{gs.answered} of {gs.target} questions answered. A topic gets a ✓ once you answer {Math.round(TARGET * 100)}% of it. Progress is saved in this browser.</p>
          </div>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap prep-two">
          <div>
            <h2 className="section-title">Practice by topic</h2>
            <div className="rows">
              {g.topics.map((t, i) => {
                const td = topicDone(p, `${g.id}/${t.id}`, t.count);
                return (
                <Link key={t.id} to={`/placements/${g.id}/${t.id}`} className={`row ${td.done ? 'is-done' : ''}`} style={{ '--i': i }}>
                  <span className="tile tile-init" aria-hidden="true">{TOPIC_BADGE[t.id] ?? (t.title.replace(/[^A-Za-z ]/g, '').split(' ').filter((w) => !/^(and|of|the)$/i.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'Q')}</span>
                  <span className="row-body">
                    <span className="row-title">{t.title}{td.done ? <span className="done-tick" aria-label="done"> ✓</span> : null}</span>
                    <span className="muted small">{td.answered}/{t.count} answered{g.mocks.some((m) => m.topic === t.id) ? ' · has a mock test' : ''}</span>
                    <Bar pct={td.pct} label={`${t.title} progress`} done={td.done} />
                  </span>
                  <span className="row-go" aria-hidden="true">→</span>
                </Link>
                );
              })}
            </div>
          </div>
          <aside>
            <h2 className="section-title">{g.title} mock tests</h2>
            <p className="muted small">Each covers all topics in this section.{g.mocks.some((m) => m.topic) ? ' Topic mock tests are inside each topic.' : ''}</p>
            <div className="rows">{g.mocks.filter((m) => !m.topic).map((m) => <MockCard key={m.id} m={m} />)}</div>
            <PromoPair compact place="section" />
          </aside>
        </div>
      </section>
    </>
  );
}

/**
 * Explanation in three parts when the text has them ("How to solve:", "Step:" lines, "Shortcut:"),
 * otherwise the plain text. The correct answer is always stated first.
 */
function Explanation({ ex, lead, answer }) {
  const lines = String(ex).split('\n').filter(Boolean);
  const method = lines.find((l) => l.startsWith('How to solve:'))?.slice(13).trim();
  const key = lines.find((l) => l.startsWith('Key idea:'))?.slice(9).trim();
  const steps = lines.filter((l) => l.startsWith('Step:')).map((l) => l.slice(5).trim());
  const others = lines.filter((l) => l.startsWith('Not:')).map((l) => l.slice(4).trim());
  const shortcut = lines.find((l) => l.startsWith('Shortcut:'))?.slice(9).trim();
  const remember = lines.find((l) => l.startsWith('Remember:'))?.slice(9).trim();
  const plain = lines.filter((l) => !/^(How to solve|Key idea|Step|Not|Shortcut|Remember):/.test(l));
  return (
    <div className="explain">
      <p className="explain-head">{lead && lead !== 'Answer' ? <b>{lead} </b> : null}<span>Answer: <b><Rich text={answer} /></b></span></p>
      {method ? <p className="explain-method"><b>How to solve:</b> <Rich text={method} /></p> : null}
      {key ? <p className="explain-method"><b>Key idea:</b> <Rich text={key} /></p> : null}
      {steps.length ? <ol className="explain-steps">{steps.map((st, i) => <li key={i}><Rich text={st} /></li>)}</ol> : null}
      {plain.length ? plain.map((l, i) => <p key={i}><Rich text={l} /></p>) : null}
      {others.length ? (
        <div className="explain-others"><b>Why not the others:</b><ul>{others.map((o, i) => <li key={i}><Rich text={o} /></li>)}</ul></div>
      ) : null}
      {shortcut ? <p className="explain-shortcut"><b>⚡ Shortcut:</b> <Rich text={shortcut} /></p> : null}
      {remember ? <p className="explain-shortcut"><b>💡 Remember:</b> <Rich text={remember} /></p> : null}
    </div>
  );
}

function CodeBlock({ code, lang }) {
  return (
    <pre className="code" data-lang={lang === 'pseudo' ? 'Pseudocode' : lang?.toUpperCase()}>
      <code>{code}</code>
    </pre>
  );
}

const COMPANY_NAME = { 'tcs-nqt': 'TCS NQT', infosys: 'Infosys', infytq: 'InfyTQ', 'wipro-elite-nth': 'Wipro', 'cognizant-genc': 'Cognizant', accenture: 'Accenture', capgemini: 'Capgemini', hcltech: 'HCLTech', deloitte: 'Deloitte', 'tech-mahindra': 'Tech Mahindra', ltimindtree: 'LTIMindtree' };

function QuestionBody({ q, n }) {
  return (
    <>
      {q.asked?.length ? (
        <span className="asked-flag" title="Reported by candidates from recent tests (memory-based), rewritten with our own worked solution">★ Asked in {q.asked.map((c) => COMPANY_NAME[c] ?? c).join(', ')}{q.askedWhen ? ` (${q.askedWhen})` : ''} · memory-based</span>
      ) : null}
      {q.passage ? (
        <details className="passage">
          <summary>Passage: {q.passage.title}</summary>
          <p>{q.passage.text}</p>
        </details>
      ) : null}
      <p className="q-text">
        {n ? <span className="q-num">{n}.</span> : null}
        <Rich text={q.q} />
      </p>
      {q.code ? <CodeBlock code={q.code} lang={q.lang} /> : null}
      {/* Figures are SVG drawn by our own build script (content/placements/visual.mjs), never user input. */}
      {q.svg ? <div className="q-figure" dangerouslySetInnerHTML={{ __html: q.svg }} /> : null}
    </>
  );
}

/** One practice question: pick an option, see the answer and explanation. `saved` is the earlier pick. */
/** "Formulae to remember" box above a topic's questions (topic data may carry `formulae`: [{ title, items }]). */
function FormulaBox({ groups }) {
  return (
    <details className="formula-box">
      <summary>Formulae to remember <span className="muted small">(tap to open)</span></summary>
      <div className="formula-grid">
        {groups.map((g) => (
          <div key={g.title} className="formula-group">
            <h3>{g.title}</h3>
            <ul>{g.items.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>
          </div>
        ))}
      </div>
    </details>
  );
}

function PracticeQuestion({ q, n, saved, onPick, reveal }) {
  const picked = saved ?? null;
  const show = picked !== null || reveal;
  return (
    <div className={`q-card ${q.code ? 'has-code' : ''} ${picked !== null ? (picked === q.a ? 'is-right' : 'is-wrong') : ''}`}>
      <QuestionBody q={q} n={n} />
      <div className="opts">
        {q.options.map((o, i) => {
          const state = show ? (i === q.a ? 'correct' : i === picked ? 'wrong' : 'dim') : '';
          return (
            <button key={i} className={`opt ${state}`} disabled={show} onClick={() => onPick(i)}>
              <span className="opt-key">{'ABCD'[i]}</span>
              <span><Rich text={o} /></span>
            </button>
          );
        })}
      </div>
      {show && q.ex ? <Explanation ex={q.ex} lead={picked === null ? 'Answer' : picked === q.a ? 'Correct.' : 'Not quite.'} answer={q.options[q.a]} /> : null}
    </div>
  );
}

/** /placements/:group/:topic */
export function PrepTopic() {
  const { group, topic } = useParams();
  const [search] = useSearchParams();
  const idx = useJson('index.json');
  const { data, error } = useJson(`t/${group}/${topic}.json`);
  const p = useProgress();
  const topicKey = `${group}/${topic}`;
  const picks = p.t[topicKey] ?? {};
  const [reveal, setReveal] = useState(false);
  const [shown, setShown] = useState(40);
  const g = idx.data ? findGroup(idx.data, group) : null;
  const company = group === 'asked' || group === 'practice' ? idx.data?.companies.find((c) => c.id === topic) : null;
  // Opened from a company's practice page (?c=tcs-nqt): "back" returns there.
  const from = idx.data?.companies.find((c) => c.id === search.get('c') && c.outline);
  // Previously asked questions of one test section (?section=Numerical Ability), from the practice page.
  const section = group === 'asked' ? search.get('section') : null;
  // Opened from a company's practice: that topic's short set (the full topic page has every question).
  const tset = group === 'asked' ? null : from?.outline.flatMap((x) => x.topics).find((t) => t.g === group && t.id === topic)?.set;
  const heading = !data ? 'Practice' : group === 'asked' && company ? `${company.name} previous year questions${section ? `: ${section}` : ' with solutions'}` : `${data.title} questions`;
  useTitle(heading);
  if (error) return <Failed />;
  if (!data) return <Loading />;
  const questions = section ? data.questions.filter((q) => q.section === section) : tset ? data.questions.filter((q) => tset.includes(q.id)) : data.questions;
  const fullPage = `/placements/${group}/${topic}`;
  // The practice section page it was opened from (?s=numerical-ability, or infytq/python for a multi-test company).
  const sec = search.get('s');
  const owner = from ?? (section && company?.outline ? company : null);
  const back = owner && sec ? [`/placements/companies/${owner.id}/practice/${sec}`, `${owner.name} practice`] : section && company?.outline ? [`/placements/companies/${company.id}/practice`, `${company.name} practice`] : company ? [`/placements/companies/${company.id}`, company.name] : from ? [`/placements/companies/${from.id}/practice`, `${from.name} practice`] : [`/placements/${group}`, g?.title ?? 'Back'];
  const answeredQs = questions.filter((q) => picks[q.id] !== undefined);
  const right = answeredQs.filter((q) => picks[q.id] === q.a).length;
  // Count only this page's questions (a section of the previously asked list is part of one topic key).
  const td = topicDone({ t: { [topicKey]: Object.fromEntries(answeredQs.map((q) => [q.id, 1])) } }, topicKey, questions.length);
  const firstOpen = questions.findIndex((q) => picks[q.id] === undefined);
  return (
    <>
      <PageHero eyebrow={<Link to={back[0]}>← {back[1]}</Link>} title={heading} sub={tset ? `${data.desc} ${questions.length} questions picked for the ${from.name} test, with answers and explanations.` : `${data.desc} ${questions.length} questions with answers and explanations.`} />
      <section className="section tight">
        <div className="wrap narrow">
          {data.formulae && !tset && !section ? <FormulaBox groups={data.formulae} /> : null}
          {NQT_LESSONS[topicKey] && !section ? <VideoWalkthrough id={NQT_LESSONS[topicKey].id} title={NQT_LESSONS[topicKey].title} label={`TCS NQT 2027 video lesson, Day ${NQT_LESSONS[topicKey].day}`} hint="" note={`${NQT_LESSONS[topicKey].title}. Questions reported by candidates, solved step by step, with shortcuts.`} /> : null}
          <div className="practice-head">
            <div className="practice-stats">
              <span><b>{answeredQs.length}</b>/{td.target} answered{td.done ? ' · done ✓' : ''}</span>
              <span className="muted">{right} correct{answeredQs.length ? ` (${Math.round((right / answeredQs.length) * 100)}%)` : ''}</span>
            </div>
            <Bar pct={td.pct} label="Topic progress" done={td.done} />
            <p className="muted small">{td.done ? `Done: you have answered over ${Math.round(TARGET * 100)}% of this topic.` : `Answer ${td.goal} (${Math.round(TARGET * 100)}%) to get the ✓ for this topic.`} Saved in this browser.</p>
            <div className="toolbar-actions wrap-row">
              {firstOpen > 0 ? <button className="btn btn-small" onClick={() => { setShown(Math.max(shown, firstOpen + 10)); setTimeout(() => document.getElementById(`q-${firstOpen + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); }}>Continue from Q{firstOpen + 1}</button> : null}
              <button className="btn btn-ghost btn-small" onClick={() => setReveal((v) => !v)}>{reveal ? 'Hide answers' : 'Show all answers'}</button>
              {answeredQs.length ? <button className="btn btn-ghost btn-small" onClick={() => { if (confirm('Clear your answers for this topic?')) { resetTopic(topicKey); setReveal(false); setShown(40); } }}>Reset</button> : null}
            </div>
          </div>
          {tset ? <p className="more-note">A short set for the {from.name} test. Want more {data.title} practice? <Link to={fullPage}>See all {data.questions.length} questions</Link>.</p> : null}
          <div className="q-list">
            {questions.slice(0, shown).map((q, i) => (
              <div key={q.id} id={`q-${i + 1}`}>
                <PracticeQuestion q={q} n={i + 1} reveal={reveal} saved={picks[q.id]} onPick={(pick) => answer(topicKey, q.id, pick)} />
              </div>
            ))}
          </div>
          {shown < questions.length ? (
            <div className="center spaced-top-block">
              <button className="btn btn-ghost" onClick={() => setShown((n) => n + 40)}>Show more ({questions.length - shown} left)</button>
            </div>
          ) : null}
          {tset ? (
            <div className="cta-inline">
              <b>Want more {data.title} practice?</b>
              <p className="muted small">You have seen the {questions.length} questions picked for the test. The full topic has {data.questions.length}.</p>
              <Link to={fullPage} className="btn btn-small">All {data.questions.length} questions →</Link>
            </div>
          ) : null}
          {company ? (
            <div className="cta-inline">
              <b>Now try a full {company.name} mock test</b>
              <div className="rows">{company.mocks.map((m) => <MockCard key={m.id} m={m} />)}</div>
            </div>
          ) : null}
          {g && g.mocks.some((m) => m.topic === topic) ? (
            <div className="cta-inline">
              <b>Ready for a timed {data.title} test?</b>
              <div className="rows">{g.mocks.filter((m) => m.topic === topic).map((m) => <MockCard key={m.id} m={m} />)}</div>
            </div>
          ) : g ? (
            <div className="cta-inline">
              <b>Ready for a timed test?</b>
              <p className="muted small">Mock tests for {g.title} cover all its topics.</p>
              <Link to={`/placements/${g.id}`} className="btn btn-small">See {g.title} mock tests →</Link>
            </div>
          ) : null}
          <PromoPair compact place="topic" className="tg-end" />
        </div>
      </section>
    </>
  );
}

/** /placements/companies */
export function PrepCompanies() {
  useTitle('Company-wise placement preparation');
  const { data, error } = useJson('index.json');
  const p = useProgress();
  return (
    <>
      <PageHero eyebrow={<Link to="/placements">← Placements</Link>} title="Company-wise placement preparation" sub="Test patterns, tips, previous year questions, coding practice and three mock tests for each company that hires freshers in large numbers." />
      <section className="section tight">
        <div className="wrap">
          {error ? <Failed /> : !data ? <Loading /> : (
            <div className="course-grid company-grid">
              {data.companies.map((c) => (
                <Link key={c.id} to={`/placements/companies/${c.id}`} className="course-tile">
                  <CompanyLogo c={c} />
                  <span className="grow">
                    <b>{c.name}</b>
                    <small className="muted">{c.full}</small>
                    <CompanyMini c={c} p={p} />
                  </span>
                  <span className="row-go" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          )}
          <PromoPair place="companies" className="tg-end" />
        </div>
      </section>
    </>
  );
}

// ---------- coding practice ----------
const LEVELS = ['Easy', 'Medium', 'Hard'];
const LEVEL_PILL = { Easy: 'pill pill-accent', Medium: 'pill pill-warn', Hard: 'pill pill-hard' };
const companyName = (companies, id) => companies.find((x) => x.id === id)?.name ?? id;

/** Shown on lists of coding problems: every problem now has an editor. */
function CodingSoon() {
  return (
    <p className="soon-note">
      <b>Write and run your code right here.</b> Open any problem, pick C, C++, Java, Python or JavaScript, and check your solution against the examples and hidden test cases.
    </p>
  );
}

/** "TCS NQT · Sep 2023" style badges for the companies that reportedly asked a problem. */
function AskedBadges({ asked, companies, only, link }) {
  const list = only ? asked.filter((a) => a.company === only) : asked;
  if (!list.length) return <span className="pill">Practice</span>;
  return (
    <span className="asked-badges">
      {list.map((a) => {
        const label = `${companyName(companies, a.company)}${a.when ? ` · ${a.when}` : ''}`;
        return link ? (
          <Link key={a.company} to={`/placements/companies/${a.company}`} className="asked-badge">{label}</Link>
        ) : (
          <span key={a.company} className="asked-badge">{label}</span>
        );
      })}
    </span>
  );
}

function CodingRow({ prob, companies, only }) {
  return (
    <Link to={`/placements/coding/${prob.id}`} className="mock-card coding-row">
      <div>
        <b>{prob.title}</b>
        <span className="coding-meta">
          <span className={LEVEL_PILL[prob.level]}>{prob.level}</span>
          <span className="muted small">{prob.topic}</span>
        </span>
        <AskedBadges asked={prob.asked} companies={companies} only={only} />
      </div>
      <span className="row-go" aria-hidden="true">→</span>
    </Link>
  );
}

/** A date such as "22 Nov 2026" or "Sep 2023" from an asked tag's `when` (a leading "SP / DSE · " is ignored); null for anything else. */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
function whenDate(when) {
  const m = /^(?:SP \/ DSE · )?(?:(\d{1,2}) )?([A-Z][a-z]{2}) (\d{4})$/.exec(when ?? '');
  const mo = m ? MONTHS.indexOf(m[2].toLowerCase()) : -1;
  return mo < 0 ? null : { label: `${m[1] ? `${m[1]} ` : ''}${m[2]} ${m[3]}`, sort: Number(m[3]) * 10000 + mo * 100 + Number(m[1] ?? 0) };
}

/**
 * One company's coding problems, as one dropdown folder per test date (newest first), like
 * "22 Nov 2026 questions (10)". Problems with no exact date, or reported over several dates, go in a last
 * "Earlier questions" folder. A company with no dated problems gets the plain list.
 */
function DatedCodingList(props) {
  return (
    <>
      {props.company === 'infosys' ? <div style={{ marginBottom: 14 }}><YouTubeCard place="infosys-coding" href={YOUTUBE_INFOSYS_CODING_URL} title="Infosys previously asked coding questions: video solutions" text="Watch the playlist: brute force to the fast idea, step by step" /></div> : null}
      <DatedCodingListInner {...props} />
    </>
  );
}
function DatedCodingListInner({ problems, companies, company }) {
  const groups = new Map();
  let earlier = [];
  for (const prob of problems) {
    const d = whenDate(prob.asked.find((a) => a.company === company)?.when);
    if (!d) { earlier.push(prob); continue; }
    if (!groups.has(d.label)) groups.set(d.label, { label: d.label, sort: d.sort, list: [] });
    groups.get(d.label).list.push(prob);
  }
  const folders = [...groups.values()].sort((a, b) => b.sort - a.sort);
  if (!folders.length) return <div className="rows coding-list">{problems.map((prob) => <CodingRow key={prob.id} prob={prob} companies={companies} />)}</div>;
  if (earlier.length) folders.push({ label: 'Earlier', earlier: true, list: earlier });
  return (
    <div className="date-folders">
      {folders.map((f) => (
        <details key={f.label} className="date-folder">
          <summary><span className="date-folder-name">{f.earlier ? 'Earlier questions' : `${f.label} questions`}</span><span className="date-folder-count">{f.list.length}</span></summary>
          <div className="rows coding-list">{f.list.map((prob) => <CodingRow key={prob.id} prob={prob} companies={companies} />)}</div>
        </details>
      ))}
    </div>
  );
}

/** /placements/coding  (all problems, filter by company, topic and difficulty) */
export function PrepCoding() {
  useTitle('Coding practice: previously asked company coding questions');
  const { data, error } = useJson('index.json');
  const start = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('company') : null;
  const [company, setCompany] = useState(start || 'all');
  const [topic, setTopic] = useState('all');
  const [level, setLevel] = useState('all');
  const list = useMemo(() => {
    if (!data) return [];
    return data.coding.filter(
      (p) => (company === 'all' || p.asked.some((a) => a.company === company)) && (topic === 'all' || p.topic === topic) && (level === 'all' || p.level === level),
    );
  }, [data, company, topic, level]);
  const companies = data ? data.companies.filter((c) => data.coding.some((p) => p.asked.some((a) => a.company === c.id))) : [];
  const topics = data ? [...new Set(data.coding.map((p) => p.topic))] : [];
  const chips = (value, set, items) => (
    <div className="chips">
      {[['all', 'All'], ...items].map(([v, label]) => (
        <button key={v} type="button" className={`chip ${value === v ? 'on' : ''}`} aria-pressed={value === v} onClick={() => set(v)}>{label}</button>
      ))}
    </div>
  );
  return (
    <>
      <PageHero eyebrow={<Link to="/placements">← Placements</Link>} title="Previous year coding questions" sub="Coding questions candidates reported from TCS, Infosys, Wipro, Accenture, Cognizant and more, written up with our own examples and hints. Free." />
      <section className="section tight">
        <div className="wrap">
          {error ? <Failed /> : !data ? <Loading /> : (
            <>
              <CodingSoon />
              {data.codingPapers?.length ? (
                <details className="paper-box">
                  <summary><b>Timed coding papers</b> <span className="muted small">({data.codingPapers.filter((x) => x.kind === 'mock' && !x.unlisted).length}: Infosys SP / DSE and TCS NQT Advanced Coding mocks)</span></summary>
                  <div className="rows">{data.codingPapers.filter((x) => x.kind === 'mock' && !x.unlisted).map((x) => <PaperRow key={x.id} paper={x} />)}</div>
                </details>
              ) : null}
              <div className="coding-filters">
                <span className="muted small">Company</span>
                {chips(company, setCompany, companies.map((c) => [c.id, c.name]))}
                <span className="muted small">Topic</span>
                {chips(topic, setTopic, topics.map((t) => [t, t]))}
                <span className="muted small">Difficulty</span>
                {chips(level, setLevel, LEVELS.map((l) => [l, l]))}
              </div>
              <p className="muted small" aria-live="polite">{list.length} of {data.coding.length} problems</p>
              {company !== 'all' && list.length ? (
                <DatedCodingList problems={list} companies={data.companies} company={company} />
              ) : (
                <div className="rows coding-list">
                  {list.map((p) => <CodingRow key={p.id} prob={p} companies={data.companies} />)}
                </div>
              )}
              {!list.length ? <p className="muted">No problems match these filters.</p> : null}
              <p className="muted small spaced-top">Company tags are memory-based reports from candidates and public prep sites; companies do not publish their questions, and the exact problems change between drives.</p>
            </>
          )}
          <PromoPair compact place="coding" className="tg-end" />
        </div>
      </section>
    </>
  );
}

/** Statement, input/output, constraints and examples of one coding problem. */
function ProblemBody({ p }) {
  return (
    <>
      <p className="coding-statement">{p.statement}</p>
      <h3>Input</h3>
      <p>{p.input}</p>
      <h3>Output</h3>
      <p>{p.output}</p>
      <h3>Constraints</h3>
      <p className="muted">{p.constraints}</p>
      {p.samples.map((s, i) => (
        <div key={i} className="sample">
          <h3>Example {i + 1}</h3>
          <div className="sample-io">
            <div><span className="muted small">Input</span><pre className="code"><code>{s.in}</code></pre></div>
            <div><span className="muted small">Output</span><pre className="code"><code>{s.out}</code></pre></div>
          </div>
        </div>
      ))}
    </>
  );
}

/** One timed coding paper as a row (used on the coding hub and the company page). */
function PaperRow({ paper }) {
  return (
    <Link to={`/placements/coding/papers/${paper.id}`} className="mock-card coding-row">
      <span className="mock-num" aria-hidden="true">{paper.kind === 'mock' ? '⏱' : '★'}</span>
      <div>
        <b>{paper.title}</b>
        <span className="coding-meta">
          {paper.levels.map((l, i) => <span key={i} className={LEVEL_PILL[l]}>{l}</span>)}
          <span className="muted small">{paper.levels.length} problems · {dur(paper.minutes)}</span>
        </span>
      </div>
      <span className="row-go" aria-hidden="true">→</span>
    </Link>
  );
}

/** Which job each test leads to, with reported pay. */
function RolesSection({ c }) {
  return (
    <section className="section tight roles-strip">
      <div className="wrap">
        <h2 className="section-title" id="roles">{c.name} jobs, tests and salaries</h2>
        <p className="muted small">Which test leads to which job, and what each job pays. Salaries are reported yearly packages (CTC) for freshers; your offer letter is final.</p>
        <div className="role-cards">
          {c.roles.map((r) => (
            <div key={r.role} className="role-card">
              <div className="role-head"><b>{r.role}</b><span className="pill pill-accent role-pay">{r.pay}</span></div>
              {r.payNote ? <small className="muted">{r.payNote}</small> : null}
              <p><span className="muted small">Test</span><br />{r.test}</p>
              <p><span className="muted small">After the test</span><br />{r.after}</p>
              {r.go ? <Link to={r.go === 'mocks' ? `/placements/companies/${c.id}/mocks` : `/placements/companies/${c.id}/${r.go}`} className="more-link">Mock tests for this →</Link> : null}
            </div>
          ))}
        </div>
        {c.rolesNote ? <p className="note spaced-top">{c.rolesNote} <Link to={`/placements/companies/${c.id}/mocks`} className="more-link">Go to the full mocks →</Link></p> : null}
      </div>
    </section>
  );
}

/** Infosys SP / DSE coding round: pattern, notes, and the timed papers. */
function CodingRound({ r, papers }) {
  const list = r.papers.map((id) => papers.find((x) => x.id === id)).filter(Boolean);
  const reported = list.filter((x) => x.kind === 'reported');
  const mocks = list.filter((x) => x.kind === 'mock' && !x.unlisted);
  return (
    <>
      <h2 className="section-title spaced" id="sp-dse">{r.title}</h2>
      <p>{r.about}</p>
      <div className="table-wrap">
        <table className="pattern">
          <thead><tr><th>Problem</th><th>Suggested time</th><th>Marks</th></tr></thead>
          <tbody>
            {r.pattern.map(([title, , time, marks]) => <tr key={title}><td>{title}</td><td>{time}</td><td>{marks}</td></tr>)}
            <tr className="total"><td>Total: {r.pattern.length} problems</td><td>{r.minutes / 60} hours</td><td>{r.pattern.reduce((a, x) => a + x[3], 0)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="tips">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <h3>Reported papers by date</h3>
      <p className="muted small">Problems candidates reported after the real rounds (memory-based), rewritten in our own words with tested sample answers. Take them as a timed paper or open any problem on its own.</p>
      <div className="rows">{reported.map((x) => <PaperRow key={x.id} paper={x} />)}</div>
      {mocks.length ? <p className="muted small spaced-top">The {mocks.length} coding mocks (one easy, one medium and one hard problem in 3 hours) are in the <a href="#mocks-sp-dse">mock tests section</a> above.</p> : null}
      <h3>Tips for the coding round</h3>
      <ul className="tips">{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>
    </>
  );
}

/**
 * Problem on the left, editor on the right (each side scrolls on its own, so there is no scrolling
 * back and forth). On narrow screens the two sides become "Problem" and "Code" tabs.
 */
function SplitPane({ problem, solution, code }) {
  const [pane, setPane] = useState('problem');
  const [left, setLeft] = useState('description');
  const leftBody = useRef(null);
  const showLeft = (tab) => { setLeft(tab); if (leftBody.current) leftBody.current.scrollTop = 0; };
  const [full, setFull] = useState(false);
  const [pct, setPct] = useState(() => { try { return Number(localStorage.getItem('oua-split-pct')) || 42; } catch { return 42; } });
  const box = useRef(null);
  // Full screen: the workspace covers the whole window (Esc leaves it), for the most room to type.
  useEffect(() => {
    if (!full) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setFull(false); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [full]);
  function drag(e) {
    e.preventDefault();
    const r = box.current.getBoundingClientRect();
    const move = (ev) => setPct(Math.round(Math.min(65, Math.max(25, ((ev.clientX - r.left) / r.width) * 100))));
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      setPct((p) => { try { localStorage.setItem('oua-split-pct', String(p)); } catch { /* private mode */ } return p; });
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }
  return (
    <div ref={box} className={`split is-${pane} ${full ? 'is-full' : ''}`} style={{ '--left': `${pct}fr`, '--right': `${100 - pct}fr` }}>
      <div className="split-tabs" role="tablist" aria-label="Problem or code">
        <button type="button" role="tab" aria-selected={pane === 'problem'} className={`chip ${pane === 'problem' ? 'on' : ''}`} onClick={() => setPane('problem')}>Problem</button>
        <button type="button" role="tab" aria-selected={pane === 'code'} className={`chip ${pane === 'code' ? 'on' : ''}`} onClick={() => setPane('code')}>Code</button>
      </div>
      <div className="split-left lc-panel">
        {solution ? (
          <div className="lc-strip">
            <div className="lc-tabs" role="tablist" aria-label="Description or solution">
              <button type="button" role="tab" aria-selected={left === 'description'} className={left === 'description' ? 'on' : ''} onClick={() => showLeft('description')}>Description</button>
              <button type="button" role="tab" aria-selected={left === 'solution'} className={left === 'solution' ? 'on' : ''} onClick={() => showLeft('solution')}>Solution</button>
            </div>
          </div>
        ) : <div className="lc-strip"><span className="lc-strip-title">Description</span></div>}
        <div className="lc-body" ref={leftBody}>{solution && left === 'solution' ? solution : problem}</div>
      </div>
      <div className="lc-vsplit" role="separator" aria-orientation="vertical" aria-label="Drag to resize the problem and the editor" onPointerDown={drag} onDoubleClick={() => { setPct(42); try { localStorage.setItem('oua-split-pct', '42'); } catch { /* private mode */ } }} />
      <div className="split-right lc-panel">{cloneElement(code, { expanded: full, onToggleExpand: () => setFull(!full) })}</div>
    </div>
  );
}

const SOL_LANGS = [['python', 'Python'], ['cpp', 'C++'], ['java', 'Java'], ['javascript', 'JavaScript']];
/** Runs of 3+ numbers ("1 1 2 2") read as one number in the body font, so show them in code style. */
const withNumberRuns = (text) => text.split(/(-?\d+(?: -?\d+){2,})/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
/** How one approach did on the hidden tests, in the chosen language (from scripts/check-solutions.py). */
function SolResult({ r }) {
  if (!r) return null;
  const all = r.passed === r.total;
  return <p className={`sol-result ${all ? 'ok' : 'slow'}`}>{all ? `✓ Passes all ${r.total} test cases` : `Passes ${r.passed} of ${r.total} test cases: correct, but too slow for the bigger ones`}</p>;
}
/** Worked solutions from brute force to optimal: the idea in plain words, the complexity, checked code in
 *  four languages and how each approach does on the hidden tests (hidden until asked). */
function Solution({ ed, title, video }) {
  const last = ed.approaches.length - 1;
  const [ai, setAi] = useState(0);
  const [lang, setLang] = useState('python');
  const top = useRef(null);
  const next = () => { setAi(ai + 1); top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const [copied, setCopied] = useState(false);
  const ap = ed.approaches[ai];
  const langs = SOL_LANGS.filter(([id]) => ap.code[id]);
  const cur = ap.code[lang] ? lang : langs[0]?.[0];
  const copy = () => navigator.clipboard?.writeText(ap.code[cur]).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <section className="sol" ref={top} aria-label={`${title}: solution`}>
      <h1 className="lc-title">{title}: solution</h1>
      <p className="muted small">From the first idea that works to the fastest one. Each step fixes what made the one before it slow.</p>
      <div className="sol-steps" role="tablist" aria-label="Approach">
        {ed.approaches.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={ai === i} className={`sol-step${ai === i ? ' on' : ''}`} onClick={() => setAi(i)}>
            <span className="sol-step-n">{i + 1}</span>{x.title}{i === last ? <span className="sol-best">best</span> : null}
          </button>
        ))}
      </div>
      {ap.idea.map((para, i) => <p key={`${ap.key}-${i}`}>{withNumberRuns(para)}</p>)}
      <p className="sol-cx"><span><b>Time:</b> {ap.time}</span><span><b>Space:</b> {ap.space}</span></p>
      <div className="sol-bar">
        <div className="lc-tabs sol-langs" role="tablist" aria-label="Solution language">
          {langs.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={cur === id} className={cur === id ? 'on' : ''} onClick={() => setLang(id)}>{label}</button>)}
        </div>
        <button type="button" className="btn btn-ghost btn-small" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre className="code sol-code"><code>{ap.code[cur]}</code></pre>
      <SolResult r={ap.results[cur]} />
      {ai < last ? <button type="button" className="btn btn-small" onClick={next}>Next: {ed.approaches[ai + 1].title} →</button> : null}
      {video ? <VideoWalkthrough id={video} title={title} /> : null}
    </section>
  );
}

/** /placements/coding/:id */
/** Our YouTube walkthrough: a thumbnail first, the player loads only on tap (keeps the page fast). */
function VideoWalkthrough({ id, title, label, note, hint = '(try it yourself first)' }) {
  const [on, setOn] = useState(false);
  return (
    <div className="video-walk">
      <p className="video-walk-label"><b>{label ?? 'Video walkthrough'}</b> {hint ? <span className="muted small">{hint}</span> : null}</p>
      <div className="video-frame">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={`${title}: video walkthrough`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="video-thumb" onClick={() => setOn(true)} aria-label={`Play the ${title} video walkthrough`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
            <span className="video-play" aria-hidden="true" />
          </button>
        )}
      </div>
      {note ?? MULTI_VIDEO_NOTE[id] ? <p className="muted small">{note ?? MULTI_VIDEO_NOTE[id]}</p> : null}
      <a className="muted small" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
    </div>
  );
}

export function PrepCodingProblem() {
  const { id } = useParams();
  const idx = useJson('index.json');
  const { data, error } = useJson(`coding/${id}.json`);
  const [hint, setHint] = useState(false);
  useTitle(data ? `${data.title}: coding question` : 'Coding question');
  if (error) return <Empty title="Problem not found" action={<Link className="btn btn-small" to="/placements/coding">All coding practice</Link>} />;
  if (!data || !idx.data) return <Loading />;
  const companies = idx.data.companies;
  return (
    <>
      <section className="section tight coding-section lc-single">
        <div className="wrap coding-page coding-wide">
          <nav className="lc-bar" aria-label="Breadcrumb"><Link to="/placements/coding">← Coding practice</Link></nav>
          <SplitPane
            key={data.id}
            problem={(
              <>
                <h1 className="lc-title">{data.title}</h1>
                <div className="coding-meta lc-meta">
                  <span className={LEVEL_PILL[data.level]}>{data.level}</span>
                  <span className="pill">{data.topic}</span>
                </div>
                <div className="coding-asked">
                  <span className="muted small">{data.asked.length ? 'Reported in' : 'Practice problem'}</span>
                  {data.asked.length ? <AskedBadges asked={data.asked} companies={companies} link /> : null}
                </div>
                <ProblemBody p={data} />
                {hint ? <p className="note"><b>Hint:</b> {data.hint}</p> : <button type="button" className="btn btn-ghost btn-small" onClick={() => setHint(true)}>Show hint</button>}
                {data.video ? <VideoWalkthrough id={data.video} title={data.title} /> : null}
                <PromoPair compact place="coding-problem" className="tg-end" />
                <p className="muted small spaced-top">Written for OU All In One. Company tags are memory-based candidate reports, not official questions.</p>
              </>
            )}
            solution={data.editorial ? <Solution key={data.id} ed={data.editorial} title={data.title} video={data.video} /> : null}
            code={<Runner problem={data} />}
          />
        </div>
      </section>
    </>
  );
}

/** Wall-clock countdown to `end` (ms), so a refresh or a locked phone keeps the real time left. */
function useEndTimer(end) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!end) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [end]);
  return end ? Math.max(0, Math.round((end - now) / 1000)) : null;
}
const hms = (s) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const dur = (min) => (min % 60 ? `${min} minutes` : `${min / 60} hour${min === 60 ? '' : 's'}`);
const SELF = [['full', 'Solved: passes the examples and my own tests', 1], ['part', 'Partly: works for small inputs only', 0.5], ['none', 'Not solved', 0]];

/** /placements/coding/papers/:id  (a timed coding paper; the student marks each problem themselves) */
export function PrepCodingPaper() {
  const { id } = useParams();
  const progress = useProgress();
  const idx = useJson('index.json');
  const { data, error } = useJson(`coding-papers/${id}.json`);
  const key = `oua-paper-${id}`;
  const [st, setSt] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? {}; } catch { return {}; }
  });
  const save = (next) => {
    setSt(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const [tab, setTab] = useState(0);
  const [hints, setHints] = useState({});
  const left = useEndTimer(st.end && !st.finished ? st.end : null);
  useTitle(data ? data.title : 'Coding paper');
  useEffect(() => {
    if (left === 0 && st.end && !st.finished) save({ ...st, finished: true });
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps
  if (error) return <Empty title="Paper not found" action={<Link className="btn btn-small" to="/placements/coding">All coding practice</Link>} />;
  if (!data || !idx.data) return <Loading />;
  const company = idx.data.companies.find((c) => c.id === data.company);
  const back = data.prev ? <Link to={`/placements/mock/${data.prev}`}>← Part 1 (multiple choice)</Link> : company ? <Link to={company.tests?.some((t) => t.id === 'sp-dse') ? `/placements/companies/${company.id}/sp-dse` : `/placements/companies/${company.id}#${data.anchor ?? 'sp-dse'}`}>← {company.tests ? 'SP / DSE coding round' : company.name}</Link> : <Link to="/placements/coding">← Coding practice</Link>;
  const part1 = data.prev ? mockStats(progress, data.prev).last : null;
  const marks = st.marks ?? {};
  // A problem's score is the share of hidden test cases passed by your best submission; if you never
  // submitted it, it falls back to how you marked yourself.
  const tests = st.tests ?? {};
  const fraction = (p) => (tests[p.id] ? tests[p.id].passed / tests[p.id].total : SELF.find((x) => x[0] === marks[p.id])?.[2] ?? 0);
  const score = data.problems.reduce((a, p, i) => a + data.marks[i] * fraction(p), 0);
  const total = data.marks.reduce((a, b) => a + b, 0);
  const p = data.problems[Math.min(tab, data.problems.length - 1)];
  const running = st.end && !st.finished;

  if (!st.end) {
    return (
      <>
        <PageHero eyebrow={back} title={data.title} sub={data.note} />
        <section className="section tight">
          <div className="wrap coding-page">
            <div className="table-wrap">
              <table className="pattern">
                <thead><tr><th>Problem</th><th>Level</th><th>Marks</th></tr></thead>
                <tbody>
                  {data.problems.map((q, i) => <tr key={q.id}><td>{i + 1}. {q.title}</td><td>{q.level}</td><td>{data.marks[i]}</td></tr>)}
                  <tr className="total"><td>Total</td><td>{hms(data.minutes * 60)}</td><td>{total}</td></tr>
                </tbody>
              </table>
            </div>
            <p>You get {dur(data.minutes)} for {data.problems.length === 2 ? 'both' : `all ${data.problems.length}`} problems and can switch between them freely. Write your code in the editor on each problem (C, C++, Java, Python or JavaScript), run it on the examples, and press Submit to check it against the hidden test cases, the way the real test marks you. Your score is the share of test cases your best submission passes.</p>
            <p className="muted small">The timer keeps running if you refresh or close the page, like the real test.</p>
            <button type="button" className="btn" onClick={() => { save({ end: Date.now() + data.minutes * 60000, marks: {} }); track('coding_paper_start', { paper_id: id, minutes: data.minutes }); window.scrollTo(0, 0); }}>Start the {dur(data.minutes).replace(/s$/, '').replace(' ', '-')} paper</button>
            <p className="muted small spaced-top">{data.kind === 'reported' ? `Problems are reported from memory by candidates and rewritten in our own words; they are not official ${company?.name ?? ''} questions.` : 'Practice problems written for this site in the style of the real test; not official questions.'}</p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow={back} title={data.title}>
        {running ? <span className="paper-timer" role="timer" aria-live="off">⏱ {hms(left ?? 0)} left</span> : <span className="paper-timer done">Finished</span>}
      </PageHero>
      <section className="section tight coding-section">
        <div className="wrap coding-page coding-wide">
          {st.finished ? (
            <div className="note paper-result">
              {data.prev ? <b>Part 1 (multiple choice): {part1 ? `${part1.s} / ${part1.n}` : 'not taken yet'} · Part 2 (coding, estimated): {Math.round(score)} / {total}</b> : <b>Estimated score: {Math.round(score)} / {total}</b>}
              {data.prev && !part1 ? <p className="small"><Link to={`/placements/mock/${data.prev}`}>Take part 1 →</Link></p> : null}
              <p className="muted small">Based on the test cases your best submission passed for each problem (problems you never submitted use how you marked yourself). The real test scores the same way, by hidden test cases.</p>
              <button type="button" className="btn btn-ghost btn-small" onClick={() => { save({}); setTab(0); setHints({}); }}>Take it again</button>
            </div>
          ) : null}
          <div className="chips paper-tabs" role="tablist">
            {data.problems.map((q, i) => (
              <button key={q.id} type="button" role="tab" aria-selected={tab === i} className={`chip ${tab === i ? 'on' : ''}`} onClick={() => setTab(i)}>
                {i + 1}. {q.title} {marks[q.id] === 'full' ? '✓' : marks[q.id] === 'part' ? '½' : ''}
              </button>
            ))}
          </div>
          <SplitPane
            problem={(
              <>
                <div className="coding-meta">
                  <span className={LEVEL_PILL[p.level]}>{p.level}</span>
                  <span className="muted small">{p.topic} · {data.marks[tab]} marks</span>
                </div>
                <h2 className="paper-q-title">{p.title}</h2>
                <ProblemBody p={p} />
                {st.finished || hints[p.id] ? <p className="note"><b>Hint:</b> {p.hint}</p> : <button type="button" className="btn btn-ghost btn-small" onClick={() => setHints({ ...hints, [p.id]: true })}>Show hint</button>}
                {(st.tests ?? {})[p.id] ? <p className="runner-best">Best submission so far: <b>{st.tests[p.id].passed} of {st.tests[p.id].total}</b> test cases passed.</p> : null}
                <fieldset className="self-mark">
                  <legend>Not able to run it? Mark how far you got</legend>
                  {SELF.map(([v, label]) => (
                    <label key={v} className="radio-row">
                      <input type="radio" name={`mark-${p.id}`} checked={marks[p.id] === v} onChange={() => save({ ...st, marks: { ...marks, [p.id]: v } })} />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="paper-actions">
                  {tab < data.problems.length - 1 ? <button type="button" className="btn btn-small" onClick={() => { setTab(tab + 1); document.querySelector('.paper-tabs')?.scrollIntoView({ block: 'start' }); }}>Next problem →</button> : null}
                  {running ? <button type="button" className="btn btn-ghost btn-small" onClick={() => { if (window.confirm('Finish the paper now?')) save({ ...st, finished: true }); }}>Finish paper</button> : null}
                  <Link to={`/placements/coding/${p.id}`} className="btn btn-ghost btn-small">Open this problem on its own page</Link>
                </div>
              </>
            )}
            code={
              <Runner problem={p} onResult={(r) => {
                  const prev = (st.tests ?? {})[p.id];
                  if (!prev || r.passed / r.total >= prev.passed / prev.total) save({ ...st, tests: { ...(st.tests ?? {}), [p.id]: r } });
                }} />
            }
          />
        </div>
      </section>
    </>
  );
}

// ---------- interviews ----------
const SUBJECT_ICON = { hr: '🤝', oop: '🧱', c: '🅲', cpp: '➕', java: '☕', python: '🐍', dsa: '🌳', dbms: '🗄️', sql: '🔎', os: '⚙️', cn: '🌐', se: '🔁', ai: '✨' };
const qSlug = (qid) => qid.split('/')[1];
const interviewFor = (cid) => (cid === 'infytq' ? 'infosys' : cid);

/** A reported question with a link to our answer (or coding problem) when we have one. */
function ReportedQ({ item }) {
  const to = item.code ? `/placements/coding/${item.code}` : item.qid ? `/placements/interview-questions/${item.subject}#${qSlug(item.qid)}` : null;
  return (
    <li className="reported-q">
      <span>{item.text}</span>
      {to ? <Link to={to} className="answer-link">{item.code ? 'Coding problem' : 'Answer'} →</Link> : null}
    </li>
  );
}

/** /placements/interviews */
export function PrepInterviews() {
  useTitle('Interview experiences and interview questions');
  const { data, error } = useJson('index.json');
  return (
    <>
      <PageHero eyebrow={<Link to="/placements">← Placements</Link>} title="Interview experiences and questions" sub="What TCS, Infosys, Wipro, Accenture and others asked freshers in recent interviews, and answers to the interview questions they ask most, by subject. Free." />
      <section className="section tight">
        <div className="wrap">
          {error ? <Failed /> : !data ? <Loading /> : (
            <>
              <Reveal as="h2" className="section-title">Company interview experiences</Reveal>
              <p className="muted narrow-left">Rounds, the technical and HR questions candidates reported, and tips, summarised from recent interview write-ups.</p>
              <div className="course-grid company-grid">
                {data.interviews.companies.map((iv) => {
                  const c = data.companies.find((x) => x.id === iv.company);
                  return (
                    <Link key={iv.company} to={`/placements/interviews/${iv.company}`} className="course-tile">
                      <CompanyLogo c={c} />
                      <span className="grow">
                        <b>{c.name}</b>
                        <small className="muted">{iv.technical + iv.hr} reported questions</small>
                      </span>
                      <span className="row-go" aria-hidden="true">→</span>
                    </Link>
                  );
                })}
              </div>
              <Reveal as="h2" className="section-title spaced">Interview questions by subject</Reveal>
              <p className="muted narrow-left">Short, clear answers to the questions interviewers ask most. Questions companies reportedly asked are tagged with those companies.</p>
              <div className="prep-grid">
                {data.interviews.subjects.map((s, i) => (
                  <Reveal key={s.id} delay={i * 40}>
                    <Link to={`/placements/interview-questions/${s.id}`} className="card pad prep-card">
                      <span className="feature-ico" aria-hidden="true">{SUBJECT_ICON[s.id] ?? '💬'}</span>
                      <h3>{s.title}</h3>
                      <p className="muted">{s.blurb}</p>
                      <span className="card-cta">{s.count} questions{s.asked ? ` · ${s.asked} asked by companies` : ''} <span aria-hidden="true">→</span></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
              <p className="muted small spaced-top">Interview questions vary by campus, role and interviewer. Company questions are summarised from candidates' public write-ups; the source links are on each company page.</p>
            </>
          )}
          <PromoPair place="interviews" className="tg-end" />
          <Faq items={FAQ.interviews} heading="Interview preparation: common questions" />
        </div>
      </section>
    </>
  );
}

/** /placements/interviews/:company */
export function PrepInterviewCompany() {
  const { company } = useParams();
  const idx = useJson('index.json');
  const { data, error } = useJson(`interviews/company/${company}.json`);
  const c = idx.data?.companies.find((x) => x.id === company);
  useTitle(c ? `${c.name} interview experience and questions` : 'Interview experience');
  if (error) return <Empty title="Interview experience not found" action={<Link className="btn btn-small" to="/placements/interviews">All interviews</Link>} />;
  if (!data || !idx.data) return <Loading />;
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/interviews">← Interview preparation</Link>} title={`${c.name} interview experience and questions`} sub={data.summary}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <section className="section tight">
        <div className="wrap prep-two">
          <div>
            <h2 className="section-title">Selection process</h2>
            <ol className="rounds">
              {data.rounds.map((r) => (
                <li key={r.title}><b>{r.title}</b><span className="muted">{r.what}</span></li>
              ))}
            </ol>
            <PromoPair compact place="interview-company" className="tg-end" />

            <h2 className="section-title spaced">What they focus on</h2>
            <div className="chips wrap-chips">{data.focus.map((f) => <span key={f} className="chip static">{f}</span>)}</div>

            <h2 className="section-title spaced">Technical questions candidates reported</h2>
            <ul className="reported">{data.technical.map((t) => <ReportedQ key={t.text} item={t} />)}</ul>

            <h2 className="section-title spaced">HR and managerial questions</h2>
            <ul className="reported">{data.hr.map((t) => <ReportedQ key={t.text} item={t} />)}</ul>

            <h2 className="section-title spaced">Tips</h2>
            <ul className="tips">{data.tips.map((t) => <li key={t}>{t}</li>)}</ul>

            <h2 className="section-title spaced">Reported experiences</h2>
            <div className="rows">
              {data.reports.map((r) => (
                <div key={r.label} className="card pad report">
                  <b>{r.label}</b>
                  <p className="muted">{r.text}</p>
                </div>
              ))}
            </div>
            <p className="muted small spaced-top">Summarised in our own words from public candidate write-ups. Questions change between drives and interviewers.</p>
          </div>
          <aside>
            <h2 className="section-title">Prepare for {c.name}</h2>
            <div className="rows">
              <Link to={`/placements/companies/${company}`} className="mock-card">
                <span className="mock-num">✓</span>
                <div><b>Test pattern and mock tests</b><small className="muted">{c.mocks.length} free timed mocks</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
              <Link to={`/placements/coding?company=${company}`} className="mock-card">
                <span className="mock-num">{'</>'}</span>
                <div><b>Coding questions</b><small className="muted">Previously asked {c.name} coding problems</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
              <Link to="/placements/interview-questions/hr" className="mock-card">
                <span className="mock-num">🤝</span>
                <div><b>HR answers</b><small className="muted">How to answer the common HR questions</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

/** /placements/interview-questions/:subject  (answers open on tap; #slug opens and scrolls to one) */
export function PrepInterviewSubject() {
  const { subject } = useParams();
  const idx = useJson('index.json');
  const { data, error } = useJson(`interviews/subject/${subject}.json`);
  const [onlyAsked, setOnlyAsked] = useState(false);
  const [open, setOpen] = useState(() => new Set(typeof window !== 'undefined' && window.location.hash ? [window.location.hash.slice(1)] : []));
  useTitle(data ? `${data.title} interview questions and answers` : 'Interview questions');
  useEffect(() => {
    if (!data || typeof window === 'undefined' || !window.location.hash) return;
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 50);
  }, [data]);
  if (error) return <Empty title="Subject not found" action={<Link className="btn btn-small" to="/placements/interviews">All interview questions</Link>} />;
  if (!data || !idx.data) return <Loading />;
  const companies = idx.data.companies;
  const askedCount = data.qs.filter((q) => q.asked.length).length;
  const list = onlyAsked ? data.qs.filter((q) => q.asked.length) : data.qs;
  const toggle = (slug) => setOpen((s) => { const n = new Set(s); n.has(slug) ? n.delete(slug) : n.add(slug); return n; });
  const others = idx.data.interviews.subjects.filter((s) => s.id !== subject);
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/interviews">← Interview preparation</Link>} title={`${data.title} interview questions`} sub={data.blurb} />
      <section className="section tight">
        <div className="wrap">
          {askedCount ? (
            <div className="chips">
              <button type="button" className={`chip ${!onlyAsked ? 'on' : ''}`} aria-pressed={!onlyAsked} onClick={() => setOnlyAsked(false)}>All {data.qs.length}</button>
              <button type="button" className={`chip ${onlyAsked ? 'on' : ''}`} aria-pressed={onlyAsked} onClick={() => setOnlyAsked(true)}>Asked by companies {askedCount}</button>
            </div>
          ) : null}
          <div className="rows qa-list">
            {list.map((q, i) => {
              const slug = qSlug(q.id);
              const isOpen = open.has(slug);
              return (
                <div key={q.id} id={slug} className={`qa ${isOpen ? 'open' : ''}`}>
                  <button type="button" className="qa-q" aria-expanded={isOpen} onClick={() => toggle(slug)}>
                    <span className="qa-n">{i + 1}</span>
                    <span className="grow">{q.q}</span>
                    <span className="qa-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {q.asked.length ? <div className="qa-asked"><AskedBadges asked={q.asked.map((company) => ({ company }))} companies={companies} /></div> : null}
                  {isOpen ? <p className="qa-a">{q.a}</p> : null}
                </div>
              );
            })}
          </div>
          <h2 className="section-title spaced">More subjects</h2>
          <div className="chips wrap-chips">
            {others.map((s) => <Link key={s.id} to={`/placements/interview-questions/${s.id}`} className="chip">{s.title}</Link>)}
          </div>
          <p className="muted small spaced-top">Answers written for OU All In One. Company tags show where candidates reported being asked this question in interviews.</p>
          <PromoPair compact place="interview-subject" className="tg-end" />
        </div>
      </section>
    </>
  );
}

/** A pattern table: rows of [title, questions, minutes]. */
function PatternTable({ rows }) {
  return (
    <div className="table-wrap">
      <table className="pattern">
        <thead><tr><th>Section</th><th>Questions</th><th>Time</th></tr></thead>
        <tbody>
          {rows.map((x) => <tr key={x.title}><td>{x.title}</td><td>{x.questions}</td><td>{x.minutes} min</td></tr>)}
          <tr className="total"><td>Total</td><td>{rows.reduce((a, x) => a + x.questions, 0)}</td><td>{rows.reduce((a, x) => a + x.minutes, 0)} min</td></tr>
        </tbody>
      </table>
    </div>
  );
}

/** What each Infosys-style test card says: pay and a one-line pattern. */
function testFacts(c, data) {
  const role = (go) => c.roles.filter((r) => r.go === go);
  const r = c.codingRound;
  return {
    'on-campus': { pay: role('on-campus')[0]?.pay, line: `On campus, off campus and referral drives. ${c.pattern.length} sections, ${c.pattern.reduce((a, x) => a + x.questions, 0)} questions in ${c.pattern.reduce((a, x) => a + x.minutes, 0)} minutes. No coding.` },
    infytq: { pay: null, line: 'A certification: Python or Java MCQs, DBMS MCQs and 2 coding problems in 3 hours. Clearing it gets you a Systems Engineer interview.' },
    'sp-dse': { pay: role('sp-dse').map((x) => `${x.role.match(/\((\w+)\)/)?.[1]} ${x.pay.replace(/ \(.*\)/, '')}`).join(' · '), line: `Coding only: 4 problems in ${(r?.minutes ?? 180) / 60} hours in the 2026 rounds (3 before). A higher score gets Specialist Programmer, a moderate one Digital Specialist Engineer.` },
  };
}

/** Company page for a company that hires through several tests (Infosys): only the choice of test. */
function MultiTestCompany({ c, data }) {
  const facts = testFacts(c, data);
  const iv = data.interviews?.companies.find((x) => x.company === c.id);
  const mocksIn = (id) => { const g = c.mockGroups.find((x) => x.id === id); return id === 'sp-dse' ? (data.codingPapers ?? []).filter((x) => x.company === c.id && x.kind === 'mock' && !x.unlisted).length : g?.mocks?.length ?? 0; };
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/companies">← Companies</Link>} title={`${c.name} preparation`} sub={`${c.name} hires freshers through ${c.tests.length} different tests. Pick yours: each one has its own pattern, practice and mock tests.`}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <section className="section tight">
        <div className="wrap">
          <h2 className="section-title">Which test are you taking?</h2>
          <div className="test-cards">
            {c.tests.map((t) => (
              <div key={t.id} className="test-card">
                <div className="role-head"><b>{t.title.replace(/ \(.*\)$/, '')}</b>{facts[t.id]?.pay ? <span className="pill pill-accent role-pay">{facts[t.id].pay}</span> : null}</div>
                <p className="muted small">{facts[t.id]?.line}</p>
                <div className="ptopic-actions">
                  <Link to={`/placements/companies/${c.id}/${t.id}`} className="btn btn-small">Mock tests ({mocksIn(t.id)})</Link>
                  <Link to={`/placements/companies/${c.id}/practice/${t.id}${t.outline.length ? '' : '/coding'}`} className="btn btn-ghost btn-small">Practise</Link>
                </div>
              </div>
            ))}
          </div>
          <p className="muted small spaced-top">Salaries are reported yearly packages (CTC) for freshers. Patterns are as reported from recent drives; always follow your official invitation.</p>
          {iv ? (
            <Link to={`/placements/interviews/${c.id}`} className="mock-card spaced-top">
              <span className="mock-num" aria-hidden="true">?</span>
              <div><b>{c.name} interview questions</b><small className="muted">{iv.technical + iv.hr} technical and HR questions candidates were asked</small></div>
              <span className="row-go" aria-hidden="true">→</span>
            </Link>
          ) : null}
          <PromoPair compact place="company" className="tg-end" />
          <a className="btn btn-ghost btn-small spaced-top" href={c.careers} target="_blank" rel="noreferrer">Official careers page ↗</a>
          <p className="muted small spaced-top">{c.name} name and logo are trademarks of their owner, shown only to identify the company. OU All In One is not affiliated with {c.name}.</p>
        </div>
      </section>
    </>
  );
}

/** /placements/companies/:id/:test  one test of a multi-test company: pattern, what to know, its mock tests. */
export function PrepCompanyTest() {
  const { id, test: testId } = useParams();
  const { data, error } = useJson('index.json');
  const c = data?.companies.find((x) => x.id === id);
  const t = c?.tests?.find((x) => x.id === testId);
  useTitle(t ? `${c.name} ${t.title.replace(/ \(.*\)$/, '')}: pattern and mock tests` : 'Company test');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (!t) return <Empty title="Test not found" action={<Link className="btn btn-small" to={c ? `/placements/companies/${c.id}` : '/placements/companies'}>{c ? c.name : 'All companies'}</Link>} />;
  const facts = testFacts(c, data)[t.id] ?? {};
  const g = c.mockGroups.find((x) => x.id === t.id);
  const r = c.codingRound;
  const papers = t.id === 'sp-dse' ? (r?.papers ?? []).map((pid) => data.codingPapers?.find((x) => x.id === pid)).filter((x) => x?.kind === 'mock' && !x?.unlisted) : [];
  const se = c.roles.find((x) => x.go === 'on-campus');
  const others = c.tests.filter((x) => x.id !== t.id);
  return (
    <>
      <PageHero eyebrow={<Link to={`/placements/companies/${c.id}`}>← {c.name}</Link>} title={t.title.replace(/ \(.*\)$/, '')} sub={facts.line}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <section className="section tight">
        <div className="wrap narrow-wrap">
          {facts.pay ? <p><span className="pill pill-accent role-pay">{facts.pay}</span></p> : null}

          <h2 className="section-title" id="mocks">Mock tests</h2>
          {t.id === 'sp-dse' ? (
            <>
              <p className="muted small">4 problems in 3 hours, like the November and December 2026 rounds, built from problems candidates reported. Write and run your code in the browser.</p>
              <div className="rows">{papers.map((x) => <PaperRow key={x.id} paper={x} />)}</div>
            </>
          ) : (
            <>
              <p className="muted small">{t.id === 'infytq' ? `The MCQ part: ${g.mocks[0].questions} questions in ${g.mocks[0].minutes} minutes. Pick the language you chose.` : `The six multiple-choice sections, ${g.mocks[0].questions} questions in ${g.mocks[0].minutes} minutes, each section timed on its own.`}</p>
              <div className="mock-grid">{g.mocks.map((m) => <MockCard key={m.id} m={m} />)}</div>
            </>
          )}
          <Link to={`/placements/companies/${c.id}/practice/${t.id}${t.outline.length ? '' : '/coding'}`} className="mock-card spaced-top">
            <span className="mock-num" aria-hidden="true">✎</span>
            <div><b>Not ready yet? Practise first</b><small className="muted">{t.outline.length ? 'Topic by topic, with worked answers and a short timed test for each' : `All ${t.coding.length} problems candidates reported, by test date, one at a time and untimed`}</small></div>
            <span className="row-go" aria-hidden="true">→</span>
          </Link>
          {t.id === 'on-campus' && c.written ? (
            <Link to="/placements/written" className="mock-card spaced-top">
              <span className="mock-num" aria-hidden="true">✉</span>
              <div><b>English Writing</b><small className="muted">Timed essay and email practice, with sample answers</small></div>
              <span className="row-go" aria-hidden="true">→</span>
            </Link>
          ) : null}

          <h2 className="section-title spaced">Test pattern</h2>
          {t.id === 'on-campus' ? <PatternTable rows={c.pattern} /> : null}
          {t.id === 'infytq' ? <PatternTable rows={g.pattern} /> : null}
          {t.id === 'sp-dse' && r ? (
            <div className="table-wrap">
              <table className="pattern">
                <thead><tr><th>Problem</th><th>Suggested time</th><th>Marks</th></tr></thead>
                <tbody>
                  {r.pattern.map(([title, , time, marks]) => <tr key={title}><td>{title}</td><td>{time}</td><td>{marks}</td></tr>)}
                  <tr className="total"><td>Total</td><td>{r.minutes / 60} hours</td><td>{r.pattern.reduce((a, x) => a + x[3], 0)}</td></tr>
                </tbody>
              </table>
            </div>
          ) : null}
          <p className="muted small">
            {t.id === 'on-campus' ? `After the test: ${se?.after.charAt(0).toLowerCase()}${se?.after.slice(1)}` : null}
            {t.id === 'infytq' ? 'Pattern as reported in 2024: check Infosys Springboard for the current one. Round 2 (optional, 3 harder coding problems) can lead to DSE or SP.' : null}
            {t.id === 'sp-dse' ? 'Shortlisted candidates then have a technical interview and an HR interview.' : null}
          </p>

          <h2 className="section-title spaced">What to know</h2>
          <ul className="tips">{(t.id === 'on-campus' ? c.tips : t.id === 'infytq' ? g.tips : [...(r?.notes ?? []), ...(r?.tips ?? [])]).map((x) => <li key={x}>{x}</li>)}</ul>

          <h2 className="section-title spaced">Other {c.name} tests</h2>
          <div className="rows">
            {others.map((o) => (
              <Link key={o.id} to={`/placements/companies/${c.id}/${o.id}`} className="mock-card">
                <span className="mock-num" aria-hidden="true">→</span>
                <div><b>{o.title.replace(/ \(.*\)$/, '')}</b><small className="muted">{testFacts(c, data)[o.id]?.line}</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <PromoPair compact place="company-test" className="tg-end" />
        </div>
      </section>
    </>
  );
}

/** /placements/companies/:id/mocks  the company's full mock tests, on their own page. */
export function PrepCompanyMocks() {
  const { id } = useParams();
  const { data, error } = useJson('index.json');
  const c = data?.companies.find((x) => x.id === id);
  useTitle(c ? `${c.name} mock tests` : 'Mock tests');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (!c) return <Empty title="Company not found" action={<Link className="btn btn-small" to="/placements/companies">All companies</Link>} />;
  // A company with several tests keeps each test's mocks on that test's own page.
  if (c.tests) {
    return (
      <>
        <PageHero eyebrow={<Link to={`/placements/companies/${c.id}`}>← {c.name}</Link>} title={`${c.name} mock tests`} sub={`${c.name} has ${c.tests.length} different tests. Pick yours to see its mock tests.`} />
        <section className="section tight">
          <div className="wrap narrow-wrap rows">
            {c.tests.map((t) => (
              <Link key={t.id} to={`/placements/companies/${c.id}/${t.id}`} className="mock-card">
                <span className="mock-num" aria-hidden="true">⏱</span>
                <div><b>{t.title.replace(/ \(.*\)$/, '')}</b><small className="muted">{t.who}</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      </>
    );
  }
  const hasNext = c.mocks.some((m) => m.next);
  return (
    <>
      <PageHero eyebrow={<Link to={`/placements/companies/${c.id}`}>← {c.name}</Link>} title={`${c.name} mock tests`} sub={`Free, timed, and built on the reported ${c.name} pattern: ${c.mocks[0].questions} multiple-choice questions in ${c.mocks[0].minutes} minutes${hasNext ? ', then the coding part' : ''}. Your score and the answers are shown at the end.`}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <section className="section tight">
        <div className="wrap">
          <div className="mock-grid">{c.mocks.map((m) => <MockCard key={m.id} m={m} />)}</div>
          <div className="narrow-wrap" style={{ marginInline: 0 }}>
            {c.outline ? (
              <Link to={`/placements/companies/${c.id}/practice`} className="mock-card spaced-top">
                <span className="mock-num" aria-hidden="true">✎</span>
                <div><b>Not ready yet? Practise first</b><small className="muted">Topic by topic, in the order of the {c.name} test, with worked answers</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : null}
            {c.written ? (
              <Link to="/placements/written" className="mock-card spaced-top">
                <span className="mock-num" aria-hidden="true">✉</span>
                <div><b>{c.written}</b><small className="muted">The written part of the test is practised on its own timed page</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : null}
            <Link to={`/placements/companies/${c.id}`} className="more-link spaced-top">{c.name} test pattern, jobs and tips →</Link>
            <PromoPair compact place="company-mocks" className="tg-end" />
          </div>
        </div>
      </section>
    </>
  );
}

/** /placements/companies/:id */
export function PrepCompany() {
  const { id } = useParams();
  const { data, error } = useJson('index.json');
  const p = useProgress();
  const c = data?.companies.find((x) => x.id === id);
  useTitle(c ? `${c.name} preparation and mock tests` : 'Company preparation');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (!c) return <Empty title="Company not found" action={<Link className="btn btn-small" to="/placements/companies">All companies</Link>} />;
  if (c.tests && c.roles && c.mockGroups) return <MultiTestCompany c={c} data={data} />;
  const totalQ = c.pattern.reduce((a, p) => a + p.questions, 0);
  const totalM = c.pattern.reduce((a, p) => a + p.minutes, 0);
  const who = interviewFor(c.id) === c.id ? c.name : 'Infosys';
  const iv = data.interviews?.companies.find((x) => x.company === interviewFor(c.id));
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/companies">← Companies</Link>} title={`${c.name} preparation`} sub={c.about}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <CompanyDoors c={c} />
      {c.id === 'tcs-nqt' ? (
        <section className="section tight">
          <div className="wrap">
            <YouTubeCard place="tcs-main" title="TCS NQT 2027: Day by Day (full playlist)" text="A new lesson every day: previously asked questions, step-by-step solutions and shortcuts" />
          </div>
        </section>
      ) : null}
      {c.roles ? <RolesSection c={c} /> : null}
      <section className="section tight asked-strip">
        <div className="wrap">
          <h2 className="section-title">Previously asked in {who}</h2>
          <p className="muted small">What candidates reported from recent {who} tests and interviews (memory-based), with our own worked answers.</p>
          <div className="asked-tiles">
            {c.asked ? (
              <Link to={`/placements/asked/${c.id}`} className="asked-tile">
                <span className="asked-ico" aria-hidden="true">★</span>
                <b>{c.asked} test questions</b>
                <small className="muted">Aptitude and technical problems with worked solutions</small>
                <span className="asked-go">Practise →</span>
              </Link>
            ) : null}
            <a href="#coding" className="asked-tile">
              <span className="asked-ico" aria-hidden="true">{'</>'}</span>
              <b>{c.coding.length} coding problems</b>
              <small className="muted">Reported from {who} coding rounds</small>
              <span className="asked-go">See below ↓</span>
            </a>
            {iv ? (
              <Link to={`/placements/interviews/${interviewFor(c.id)}`} className="asked-tile">
                <span className="asked-ico" aria-hidden="true">?</span>
                <b>{iv.technical + iv.hr} interview questions</b>
                <small className="muted">Rounds, technical and HR questions, tips</small>
                <span className="asked-go">Read →</span>
              </Link>
            ) : null}
            {!c.asked ? (
              <div className="asked-tile is-empty">
                <span className="asked-ico" aria-hidden="true">★</span>
                <b>Test questions</b>
                <small className="muted">Not enough reliable reports from {who} tests yet, so we have not listed any. The mock tests above follow the real pattern.</small>
              </div>
            ) : null}
          </div>
          <nav className="jump" aria-label="On this page">
            <span className="muted small">On this page:</span>
            {c.roles ? <a href="#roles" className="chip">Jobs and salaries</a> : null}
            <a href="#pattern" className="chip">Test pattern</a>
            <a href="#coding" className="chip">Coding questions</a>
            {c.codingRound ? <a href="#sp-dse" className="chip">SP / DSE coding round</a> : null}
            {c.focus ? <a href="#focus" className="chip">Focus topics</a> : null}
            <a href="#tips" className="chip">Tips</a>
            {c.essay ? <a href="#essay" className="chip">Essay topics</a> : null}
            <a href="#sections" className="chip">Practise sections</a>
          </nav>
        </div>
      </section>
      <section className="section tight progress-strip">
        <div className="wrap"><CompanyProgress c={c} p={p} /></div>
      </section>
      <section className="section tight">
        <div className="wrap prep-two">
          <div>
            <h2 className="section-title" id="pattern">Test pattern</h2>
            <div className="table-wrap">
              <table className="pattern">
                <thead>
                  <tr><th>Section</th><th>Questions</th><th>Time</th></tr>
                </thead>
                <tbody>
                  {c.pattern.map((p) => (
                    <tr key={p.title}><td>{p.title}</td><td>{p.questions}</td><td>{p.minutes} min</td></tr>
                  ))}
                  <tr className="total"><td>Total</td><td>{totalQ}</td><td>{totalM} min</td></tr>
                </tbody>
              </table>
            </div>
            <p className="muted small">Reported pattern from recent drives. Companies change it between drives, so always follow your official invitation.</p>
            {c.extra ? <p className="note">{c.extra}</p> : null}

            {c.written ? (
              <Link to="/placements/written" className="mock-card">
                <span className="mock-num" aria-hidden="true">✉</span>
                <div>
                  <b>{c.written}</b>
                  <small className="muted">Timed practice for the written part of the test, with sample answers</small>
                </div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : null}
            {c.practice ? (
              <Link to={`/placements/practice/${c.id}`} className="mock-card">
                <span className="mock-num">✎</span>
                <div>
                  <b>{c.name} practice set</b>
                  <small className="muted">{c.practice} practice questions tagged for {c.name} preparation</small>
                </div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : null}


            {c.codingRound ? <CodingRound r={c.codingRound} papers={data.codingPapers ?? []} /> : null}

            {c.focus ? (
              <>
                <h2 className="section-title spaced" id="focus">Topics to focus on</h2>
                <p className="muted small">Topics listed for the {c.name} test that are easy to miss in general practice.</p>
                <div className="chips wrap-chips">
                  {c.focus.map(([to, label]) => <Link key={to} to={to.startsWith('/') ? to : `/placements/${to}`} className="chip">{label}</Link>)}
                </div>
              </>
            ) : null}

            <h2 className="section-title spaced" id="tips">Tips</h2>
            <ul className="tips">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul>

            {c.guide ? (
              <>
                {c.guide.map(([h, ps]) => (
                  <div key={h}>
                    <h2 className="section-title spaced">{h}</h2>
                    {ps.map((x) => <p key={x} className="guide-text">{x}</p>)}
                  </div>
                ))}
                <h2 className="section-title spaced">Read next</h2>
                <ul className="tips">{READ_NEXT.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
              </>
            ) : null}

            {c.essay ? (
              <>
                <h2 className="section-title spaced" id="essay">Essay practice topics</h2>
                <ul className="tips">{c.essay.map((t) => <li key={t}>{t}</li>)}</ul>
              </>
            ) : null}

            <h2 className="section-title spaced" id="coding">Previously asked coding questions</h2>
            <p className="muted small">Problems candidates reported from {c.id === 'infytq' ? 'Infosys' : c.name} coding rounds (memory-based), rewritten with our own examples.</p>
            <CodingSoon />
            <DatedCodingList problems={c.coding.map((k) => data.coding.find((x) => x.id === k)).filter(Boolean)} companies={data.companies} company={c.id === 'infytq' ? 'infosys' : c.id} />
            <Link to={`/placements/coding?company=${c.id === 'infytq' ? 'infosys' : c.id}`} className="btn btn-ghost btn-small spaced-top">All coding practice →</Link>

            <h2 className="section-title spaced" id="sections">Practise the sections</h2>
            <div className="chips wrap-chips">
              {[['aptitude', 'Aptitude'], ['reasoning', 'Reasoning'], ['verbal', 'Verbal'], ['technical', 'Technical (mixed)'], ['c', 'C'], ['java', 'Java'], ['python', 'Python']].map(([gid, label]) => (
                <Link key={gid} to={`/placements/${gid}`} className="chip">{label}</Link>
              ))}
            </div>
          </div>
          <aside>
            <h2 className="section-title">More for {c.name}</h2>
            <div className="rows">
              <Link to={`/placements/coding?company=${interviewFor(c.id)}`} className="mock-card">
                <span className="mock-num" aria-hidden="true">{'</>'}</span>
                <div><b>Coding questions</b><small className="muted">{c.coding.length} previously asked problems</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            </div>
            <a className="btn btn-ghost btn-small spaced-top" href={c.careers} target="_blank" rel="noreferrer">Official careers page ↗</a>
            <p className="muted small spaced-top">{c.name} name and logo are trademarks of their owner, shown only to identify the company. OU All In One is not affiliated with {c.name}.</p>
          </aside>
        </div>
      </section>
    </>
  );
}

/** Practice and mock tests as the two ways into a company's preparation (top of the company page). */
function CompanyDoors({ c }) {
  const topics = new Set((c.outline ?? []).flatMap((s) => s.topics.map((t) => t.id))).size;
  const mockCount = c.mockGroups ? c.mockGroups.reduce((a, g) => a + (g.mocks?.length ?? 0) + (g.papers?.length ?? 0), 0) : c.mocks.length;
  return (
    <section className="section tight">
      <div className="wrap company-doors">
        {c.outline ? (
          <Link to={`/placements/companies/${c.id}/practice`} className="door">
            <span className="door-ico" aria-hidden="true">✎</span>
            <b>{c.name} practice</b>
            <small className="muted">
              {topics} topics in the order of the test, {(c.outline ?? []).some((x) => x.topics.some((t) => t.set)) ? `${(c.outline ?? []).reduce((a, x) => a + x.topics.reduce((b, t) => b + setSize(t), 0), 0)} questions picked for the test, ` : ''}each topic with answers and a timed test{c.asked ? `, plus ${c.asked} previously asked questions` : ''}{c.coding.length ? ` and ${c.coding.length} coding problems` : ''}.
            </small>
            <span className="door-go">Start practising →</span>
          </Link>
        ) : null}
        <Link to={`/placements/companies/${c.id}/mocks`} className="door">
          <span className="door-ico" aria-hidden="true">⏱</span>
          <b>{c.name} mock tests</b>
          <small className="muted">{mockCount} full-length timed tests in the {c.name} pattern, with your score and answers at the end.</small>
          <span className="door-go">Take a mock →</span>
        </Link>
      </div>
    </section>
  );
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A company's practice for one test: Infosys has several (one practice page each), the rest one. */
function practiceOf(c, data, testId) {
  const test = c.tests ? (c.tests.find((t) => t.id === testId) ?? c.tests[0]) : null;
  const outline = test ? test.outline : c.outline;
  const coding = (test ? test.coding : c.coding).map((k) => data.coding.find((x) => x.id === k)).filter(Boolean);
  const codingWhere = test ? test.codingWhere : c.codingWhere;
  const group = test ? c.mockGroups?.find((g) => g.id === test.id) : null;
  const papers = test?.id === 'sp-dse' ? (data.codingPapers ?? []).filter((x) => x.company === c.id && x.kind === 'mock' && !x.unlisted) : [];
  const mockCount = papers.length || (group ? group.mocks ?? [] : c.mocks).length;
  // The mocks live in one place: the company's mock tests page (or, for a multi-test company, the test's own page).
  const mocksAt = test ? `/placements/companies/${c.id}/${test.id}` : `/placements/companies/${c.id}/mocks`;
  // A coding-only test (SP / DSE) has no section list: its practice is the coding page, and back goes to the company.
  const home = test && !outline.length ? `/placements/companies/${c.id}` : `/placements/companies/${c.id}/practice${test ? `/${test.id}` : ''}`;
  const base = `/placements/companies/${c.id}/practice${test ? `/${test.id}` : ''}`;
  const written = c.written && test?.id !== 'sp-dse' && test?.id !== 'infytq';
  const testName = test ? test.short : c.name;
  // The section pages, in order: the test's sections, then coding.
  const pages = [...outline.map((s) => ({ slug: slugify(s.title), title: s.title, s })), { slug: 'coding', title: 'Coding' }];
  return { test, outline, coding, codingWhere, mockCount, mocksAt, home, base, written, testName, pages };
}

/** Progress on one topic of a company's practice: a topic with a short set counts only the questions in that set. */
function setDone(p, t) {
  const key = `${t.g}/${t.id}`;
  if (!t.set) return topicDone(p, key, t.count);
  const got = Object.fromEntries(t.set.filter((id) => p.t[key]?.[id] !== undefined).map((id) => [id, 1]));
  return topicDone({ t: { [key]: got } }, key, t.set.length);
}
const setSize = (t) => t.set?.length ?? t.count;

/** One topic of a company's practice section: practice progress and the timed topic test's best score. */
function PracticeTopicRow({ t, c, p, from }) {
  const td = setDone(p, t);
  const ms = t.mock ? mockStats(p, t.mock) : null;
  return (
    <div className={`ptopic ${td.done ? 'is-done' : ''}`}>
      <div className="ptopic-body">
        <b>{t.title}{td.done ? <span className="done-tick" aria-label="done"> ✓</span> : null}</b>
        <small className="muted">
          {td.answered}/{setSize(t)} answered{ms?.taken ? ` · test best ${ms.best.s}/${ms.best.n}` : ''}
        </small>
        <Bar pct={td.pct} label={`${t.title} progress`} done={td.done} />
      </div>
      <div className="ptopic-actions">
        <Link to={`/placements/${t.g}/${t.id}?c=${c.id}&s=${encodeURIComponent(from)}`} className="btn btn-small">Practise</Link>
        {t.mock ? <Link to={`/placements/mock/${t.mock}`} className="btn btn-ghost btn-small">Timed test</Link> : null}
      </div>
    </div>
  );
}

/** The "take a full mock" card at the end of the practice pages. */
function MockCta({ pr }) {
  return (
    <Link to={pr.mocksAt} className="mock-card">
      <span className="mock-num" aria-hidden="true">⏱</span>
      <div><b>Ready? Take a full {pr.testName} mock</b><small className="muted">{pr.mockCount} timed {pr.mockCount === 1 ? 'test' : 'tests'} in the real pattern, on the mock tests page</small></div>
      <span className="row-go" aria-hidden="true">→</span>
    </Link>
  );
}

/** /placements/companies/:id/practice  the company's test sections; each opens its own page. */
export function PrepCompanyPractice() {
  const { id } = useParams();
  const { data, error } = useJson('index.json');
  const p = useProgress();
  const [search] = useSearchParams();
  const c = data?.companies.find((x) => x.id === id);
  useTitle(c ? `${c.name} practice questions by topic` : 'Company practice');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (!c || !c.outline) return <Empty title="Company not found" action={<Link className="btn btn-small" to="/placements/companies">All companies</Link>} />;
  // A multi-test company (Infosys) has one practice page per test; its company page is where the test is chosen.
  if (c.tests) {
    const t = c.tests.find((x) => x.id === search.get('test'));
    return <Navigate to={t ? `/placements/companies/${c.id}/practice/${t.id}` : `/placements/companies/${c.id}`} replace />;
  }
  return <PracticeIndex c={c} data={data} p={p} />;
}

/** The sections of one company test, each opening its own page. */
/** The TCS NQT 2027 video lessons: the overview, then one lesson per day (each also sits on its topic page). */
function NqtVideos() {
  return (
    <div className="spaced-top">
      <h2 className="section-title">Video lessons</h2>
      <div style={{ marginBottom: 14 }}><YouTubeCard place="tcs-practice" title="TCS NQT 2027: Day by Day (full playlist)" text="One topic every day: previously asked questions, step-by-step solutions and shortcuts" /></div>
      <VideoWalkthrough id={NQT_OVERVIEW.id} title={NQT_OVERVIEW.title} label="TCS NQT 2027: how the test works" hint="" note={NQT_OVERVIEW.title} />
      <ul className="lesson-list spaced-top">
        {Object.entries(NQT_LESSONS).filter(([, v], i, a) => a.findIndex(([, w]) => w.id === v.id) === i).map(([key, v]) => (
          <li key={key}><Link to={`/placements/${key}`}>Day {v.day}: {v.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}

function PracticeIndex({ c, data, p, test: testId }) {
  const pr = practiceOf(c, data, testId);
  const { test } = pr;
  const name = test ? `${c.name} ${test.short}` : c.name;
  if (!pr.outline.length && pr.coding.length) return <Navigate to={`${pr.base}/coding`} replace />;
  return (
    <>
      <PageHero eyebrow={<Link to={`/placements/companies/${c.id}`}>← {c.name}</Link>} title={`${name} practice`} sub={test ? test.who : pr.outline.some((x) => x.topics.some((t) => t.set)) ? `The ${c.name} test, section by section. Each topic has a short set of questions picked for the test, with worked answers, and a timed test.` : `Pick a section of the ${c.name} test. Each one has its topics, with worked answers and a timed test per topic.`}>
        <div className="hero-logo"><CompanyLogo c={c} size={64} /></div>
      </PageHero>
      <section className="section tight">
        <div className="wrap narrow-wrap">
          {pr.outline.some((x) => x.topics.some((t) => t.set)) ? (
            <ol className="how-steps">
              <li><b>Practise</b> a short set for each topic, picked for the test.</li>
              <li><b>Take the timed test</b> for the topic.</li>
              <li><b>Need more?</b> The Aptitude, Reasoning and Verbal pages have every question.</li>
            </ol>
          ) : null}
          <h2 className="section-title">Sections</h2>
          <div className="psections">
            {pr.outline.map((s) => {
              const done = s.topics.filter((t) => setDone(p, t).done).length;
              const qs = s.topics.reduce((a, t) => a + setSize(t), 0);
              return (
                <Link key={s.title} to={`${pr.base}/${slugify(s.title)}`} className="psection">
                  <div className="ptopic-body">
                    <b>{s.title}{done === s.topics.length ? <span className="done-tick" aria-label="done"> ✓</span> : null}</b>
                    <small className="muted">{s.topics.length} {s.topics.length === 1 ? 'topic' : 'topics'} · {qs.toLocaleString('en-IN')} questions{s.asked ? ` · ★ ${s.asked} previously asked` : ''}</small>
                    <Bar pct={s.topics.length ? Math.round((done / s.topics.length) * 100) : 0} label={`${s.title} progress`} done={done === s.topics.length} />
                  </div>
                  <span className="row-go" aria-hidden="true">→</span>
                </Link>
              );
            })}
            {pr.coding.length ? (
              <Link to={`${pr.base}/coding`} className="psection">
                <div className="ptopic-body">
                  <b>Coding</b>
                  <small className="muted">{pr.coding.length} problems candidates reported, with an online editor{c.codingMore ? '. More are coming in the next few days, keep checking.' : ''}</small>
                </div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : (
              <div className="psection is-static">
                <div className="ptopic-body"><b>Coding</b><small className="muted">{pr.codingWhere}</small></div>
              </div>
            )}
            {pr.written ? (
              <Link to="/placements/written" className="psection">
                <div className="ptopic-body"><b>{c.written}</b><small className="muted">Timed practice for the written part of the test, with sample answers</small></div>
                <span className="row-go" aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
          {c.id === 'tcs-nqt' ? <NqtVideos /> : null}
          <div className="spaced-top"><MockCta pr={pr} /></div>
        </div>
      </section>
    </>
  );
}

/** /placements/companies/:id/practice/(:test/):section  one section of the company's test: its topics, or its coding problems. */
export function PrepCompanyPracticeSection() {
  const { id, test: testId, section } = useParams();
  const { data, error } = useJson('index.json');
  const p = useProgress();
  const c = data?.companies.find((x) => x.id === id);
  const testHome = !testId && c?.tests?.some((t) => t.id === section);
  const pr = c?.outline && (!testId || c.tests?.some((t) => t.id === testId)) ? practiceOf(c, data, testId) : null;
  const at = pr ? pr.pages.findIndex((x) => x.slug === section) : -1;
  const page = at >= 0 ? pr.pages[at] : null;
  const name = pr?.test ? `${c.name} ${pr.test.short}` : c?.name;
  const heading = page ? (page.s ? `${name}: ${page.title}` : `${name}${/coding$/i.test(name) ? '' : ' coding'} problems`) : '';
  useTitle(testHome ? `${c.name} ${c.tests.find((t) => t.id === section).short} practice` : page ? `${heading} practice` : 'Company practice');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  if (testHome) return <PracticeIndex c={c} data={data} p={p} test={section} />;
  if (!page) return <Empty title="Section not found" action={<Link className="btn btn-small" to={c ? `/placements/companies/${c.id}/practice` : '/placements/companies'}>{c ? `${c.name} practice` : 'All companies'}</Link>} />;
  const s = page.s;
  const from = `${pr.test ? `${pr.test.id}/` : ''}${page.slug}`;
  const next = pr.pages[at + 1];
  const sub = s
    ? `${s.topics.length} ${s.topics.length === 1 ? 'topic' : 'topics'} of the ${pr.testName} test. Practise each one with worked answers, then take its timed test.${s.asked ? ' Questions reported from real tests are at the top.' : ''}`
    : pr.codingWhere;
  return (
    <>
      <PageHero eyebrow={<Link to={pr.home}>← {pr.outline.length ? `${name} practice` : c.name}</Link>} title={heading} sub={sub} />
      <section className="section tight">
        <div className="wrap practice-layout">
          <nav className="practice-nav" aria-label={`${pr.testName} sections`}>
            {pr.pages.map((x) => <Link key={x.slug} to={`${pr.base}/${x.slug}`} replace className={`chip ${x.slug === page.slug ? 'on' : ''}`} aria-current={x.slug === page.slug ? 'page' : undefined}>{x.title}</Link>)}
            <Link to={pr.mocksAt} className="chip">Mock tests →</Link>
          </nav>
          <div>
            {s ? (
              <>
                {s.asked ? (
                  <Link to={`/placements/asked/${c.id}?section=${encodeURIComponent(s.title)}&s=${encodeURIComponent(from)}`} className="ptopic ptopic-asked">
                    <div className="ptopic-body">
                      <b>★ Previously asked in {c.name}</b>
                      <small className="muted">{s.asked} questions reported from real tests, with worked answers</small>
                    </div>
                    <span className="btn btn-small">Practise</span>
                  </Link>
                ) : null}
                <div className="ptopics">{s.topics.map((t) => <PracticeTopicRow key={t.id} t={t} c={c} p={p} from={from} />)}</div>
                {s.topics.some((t) => t.set) ? (
                  <div className="more-practice">
                    <b>Need more practice on these topics?</b>
                    <p className="muted small">This is a short set picked for the test. Every question on the same topics is on the full pages:</p>
                    <div className="chips">
                      {[...new Set(s.topics.map((t) => t.g))].map((g) => { const sec = data.sections.find((x) => x.id === g); return sec ? <Link key={g} to={`/placements/${g}`} className="chip">{sec.title} →</Link> : null; })}
                    </div>
                  </div>
                ) : null}
              </>
            ) : pr.coding.length ? (
              <>
                <p className="muted small">{pr.coding.length} problems. Write and run your code on each problem page.</p>
                {c.codingMore ? <p className="coding-more"><b>More coming soon.</b> {c.codingMore}</p> : null}
                <DatedCodingList problems={pr.coding} companies={data.companies} company={c.id} />
              </>
            ) : null}
            <div className="practice-section spaced-top">
              {next && (next.s || pr.coding.length) ? (
                <Link to={`${pr.base}/${next.slug}`} className="mock-card">
                  <span className="mock-num" aria-hidden="true">→</span>
                  <div><b>Next: {next.title}</b><small className="muted">{next.s ? `${next.s.topics.length} topics` : `${pr.coding.length} coding problems`}</small></div>
                  <span className="row-go" aria-hidden="true">→</span>
                </Link>
              ) : <MockCta pr={pr} />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** /placements/mock/:id  intro → test → result */
/** Where a mock test lives, for its back link: the company's mock tests page (or an Infosys test page), the topic page for a topic test, else its section. */
function mockHome(idx, id) {
  if (!idx) return ['/placements', 'Placements'];
  for (const c of idx.companies) {
    const g = c.mockGroups?.find((x) => x.mocks?.some((m) => m.id === id));
    if (g && c.tests?.some((t) => t.id === g.id)) return [`/placements/companies/${c.id}/${g.id}`, `${c.name} ${c.tests.find((t) => t.id === g.id).short}`];
    if (c.mocks?.some((m) => m.id === id)) return [`/placements/companies/${c.id}/mocks`, `${c.name} mock tests`];
  }
  for (const s of [...idx.sections, ...(idx.languages ?? [])]) {
    const m = s.mocks?.find((x) => x.id === id);
    if (!m) continue;
    const t = m.topic && s.topics?.find((x) => x.id === m.topic);
    return t ? [`/placements/${s.id}/${t.id}`, t.title] : [`/placements/${s.id}`, s.title];
  }
  return ['/placements', 'Placements'];
}

export function PrepMock() {
  const { id } = useParams();
  const { data, error } = useJson(`m/${id}.json`);
  const [phase, setPhase] = useState('intro');
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [cur, setCur] = useState(0);
  const [left, setLeft] = useState(0);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [asking, setAsking] = useState(false); // in-page submit confirmation (window.confirm is blocked in many in-app browsers)
  const startedAt = useRef(0);
  const progress = useProgress();
  useTitle(data ? data.title : 'Mock test');
  const idx = useJson('index.json').data;
  const [homeTo, homeLabel] = mockHome(idx, id);

  const flat = useMemo(() => (data ? data.sections.flatMap((s, si) => s.questions.map((q) => ({ ...q, section: si }))) : []), [data]);

  useEffect(() => {
    if (phase !== 'test') return undefined;
    const t = setInterval(() => setLeft((x) => (x <= 1 ? 0 : x - 1)), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if (phase === 'test' && left === 0) finish();
  }, [left, phase]);
  useEffect(() => {
    if (phase !== 'test') return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  useEffect(() => {
    if (!asking) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setAsking(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [asking]);

  function start() {
    setAnswers({});
    setMarked({});
    setCur(0);
    setAsking(false);
    setLeft(data.minutes * 60);
    startedAt.current = Date.now();
    track('mock_start', { mock_id: id, questions: flat.length, minutes: data.minutes });
    setPhase('test');
    window.scrollTo({ top: 0 });
  }
  function finish() {
    const score = flat.filter((q) => answers[q.id] === q.a).length;
    recordMock(id, score, flat.length, Object.keys(answers));
    setAsking(false);
    setPhase('result');
    window.scrollTo({ top: 0 });
  }

  if (error) return <Failed />;
  if (!data) return <Loading />;

  if (phase === 'intro') {
    const st = mockStats(progress, id);
    return (
      <>
        <PageHero eyebrow={<Link to={homeTo}>← {homeLabel}</Link>} title={data.title} sub={`${flat.length} questions · ${data.minutes} minutes · ${data.sections.length} section${data.sections.length > 1 ? 's' : ''}`} />
        <section className="section tight">
          <div className="wrap narrow">
            <div className="panel">
              <h2>Before you start</h2>
              <div className="table-wrap">
                <table className="pattern">
                  <thead><tr><th>Section</th><th>Questions</th><th>Suggested time</th></tr></thead>
                  <tbody>{data.sections.map((s) => <tr key={s.title}><td>{s.title}</td><td>{s.questions.length}</td><td>{s.minutes} min</td></tr>)}</tbody>
                </table>
              </div>
              <ul className="tips">
                {data.next ? <li><b>This is part 1 of 2.</b> After you submit, continue straight to part 2, {data.nextLabel}, as in the real test.</li> : null}
                <li>The timer runs for the whole test ({data.minutes} minutes) and submits automatically at zero.</li>
                <li>You can move between questions and sections, and mark questions to come back to.</li>
                <li>There is no negative marking. You'll see every answer with an explanation at the end.</li>
              </ul>
              {st.taken ? <p className="muted">Taken {st.taken} time{st.taken > 1 ? 's' : ''} · best {st.best.s}/{st.best.n} · last {st.last.s}/{st.last.n}</p> : null}
              <button className="btn btn-glow" onClick={start}>Start test</button>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (phase === 'result') {
    const score = flat.filter((q) => answers[q.id] === q.a).length;
    const attempted = flat.filter((q) => answers[q.id] !== undefined).length;
    const secs = Math.round((Date.now() - startedAt.current) / 1000);
    const pct = Math.round((score / flat.length) * 100);
    return (
      <>
        <PageHero eyebrow={<Link to={homeTo}>← {homeLabel}</Link>} title="Your result" sub={data.title} />
        <section className="section tight">
          <div className="wrap narrow">
            <div className="panel result">
              {data.next ? (
                <Link to={`/placements/coding/papers/${data.next}`} className="mock-card next-part">
                  <span className="mock-num" aria-hidden="true">2</span>
                  <div><b>Continue to part 2</b><small className="muted">{data.nextLabel}. Your score for this part is saved.</small></div>
                  <span className="row-go" aria-hidden="true">→</span>
                </Link>
              ) : null}
              <div className={`big-number ${pct >= 60 ? 'good' : pct < 35 ? 'bad' : ''}`}>{score} / {flat.length}</div>
              <p className="muted center">{pct}% · attempted {attempted} · time {fmtTime(Math.min(secs, data.minutes * 60))}</p>
              <div className="table-wrap">
                <table className="pattern">
                  <thead><tr><th>Section</th><th>Correct</th><th>Accuracy</th></tr></thead>
                  <tbody>
                    {data.sections.map((s, si) => {
                      const qs = flat.filter((q) => q.section === si);
                      const ok = qs.filter((q) => answers[q.id] === q.a).length;
                      const tried = qs.filter((q) => answers[q.id] !== undefined).length;
                      return <tr key={s.title}><td>{s.title}</td><td>{ok} / {qs.length}</td><td>{tried ? Math.round((ok / tried) * 100) : 0}%</td></tr>;
                    })}
                  </tbody>
                </table>
              </div>
              <div className="toolbar-actions center">
                <button className="btn" onClick={start}>Retake</button>
                <Link className="btn btn-ghost" to="/placements">More tests</Link>
              </div>
            </div>
            <PromoPair place="mock-result" className="tg-end tg-top" />
            <div className="practice-bar">
              <b>Review answers</b>
              <label className="check"><input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} /> Only wrong or skipped</label>
            </div>
            <div className="q-list">
              {flat.map((q, i) => {
                if (onlyWrong && answers[q.id] === q.a) return null;
                const mine = answers[q.id];
                return (
                  <div key={q.id} className={`q-card ${q.code ? 'has-code' : ''}`}>
                    <QuestionBody q={q} n={i + 1} />
                    <div className="opts">
                      {q.options.map((o, oi) => (
                        <div key={oi} className={`opt ${oi === q.a ? 'correct' : oi === mine ? 'wrong' : 'dim'}`}>
                          <span className="opt-key">{'ABCD'[oi]}</span>
                          <span><Rich text={o} />{oi === mine ? ' (your answer)' : ''}</span>
                        </div>
                      ))}
                    </div>
                    {mine === undefined ? <p className="muted small">Skipped</p> : null}
                    {q.ex ? <Explanation ex={q.ex} answer={q.options[q.a]} /> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </>
    );
  }

  const q = flat[cur];
  const sec = data.sections[q.section];
  const firstOf = (si) => flat.findIndex((x) => x.section === si);
  const answered = Object.keys(answers).length;
  return (
    <section className="mock">
        {asking ? createPortal(
          <div className="confirm-overlay" role="presentation" onClick={() => setAsking(false)}>
            <div className="confirm-box" role="dialog" aria-modal="true" aria-labelledby="submit-title" onClick={(e) => e.stopPropagation()}>
              <h2 id="submit-title">Submit the test?</h2>
              <p className="muted">You have answered {answered} of {flat.length}{flat.length - answered ? `; ${flat.length - answered} left unanswered` : ''}{Object.values(marked).filter(Boolean).length ? `, ${Object.values(marked).filter(Boolean).length} marked for review` : ''}.</p>
              <div className="toolbar-actions">
                <button className="btn btn-glow" onClick={finish} autoFocus>Submit test</button>
                <button className="btn btn-ghost" onClick={() => setAsking(false)}>Keep going</button>
              </div>
            </div>
          </div>,
          document.body,
        ) : null}
      <div className="mock-bar">
        <div className="wrap mock-bar-row">
          <b className="mock-title">{data.title}</b>
          <span className={`timer ${left < 60 ? 'urgent' : ''}`} aria-live="off">⏱ {fmtTime(left)}</span>
          <button className="btn btn-small" onClick={() => setAsking(true)}>Submit</button>
        </div>
        {data.sections.length > 1 ? (
          <div className="wrap chips">
            {data.sections.map((s, si) => (
              <button key={s.title} className={`chip ${si === q.section ? 'on' : ''}`} onClick={() => setCur(firstOf(si))}>{s.title}</button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="wrap mock-body">
        <div className="mock-main">
          <p className="muted small">{sec.title} · Question {cur + 1} of {flat.length}</p>
          <div className={`q-card ${q.code ? 'has-code' : ''}`}>
            <QuestionBody q={q} />
            <div className="opts">
              {q.options.map((o, i) => (
                <button key={i} className={`opt ${answers[q.id] === i ? 'picked' : ''}`} onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}>
                  <span className="opt-key">{'ABCD'[i]}</span>
                  <span><Rich text={o} /></span>
                </button>
              ))}
            </div>
          </div>
          <div className="mock-actions">
            <button className="btn btn-ghost btn-small" disabled={cur === 0} onClick={() => setCur((c) => c - 1)}>← Previous</button>
            <button className={`btn btn-ghost btn-small ${marked[q.id] ? 'is-marked' : ''}`} onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}>{marked[q.id] ? '★ Marked' : '☆ Mark for review'}</button>
            {answers[q.id] !== undefined ? <button className="btn btn-ghost btn-small" onClick={() => setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n; })}>Clear</button> : null}
            {cur < flat.length - 1 ? <button className="btn btn-small" onClick={() => setCur((c) => c + 1)}>Next →</button> : <button className="btn btn-small" onClick={() => { if (confirm(`Submit now? You have answered ${answered} of ${flat.length}.`)) finish(); }}>Submit</button>}
          </div>
        </div>
        <aside className="mock-nav">
          <p className="muted small">{answered} answered · {Object.values(marked).filter(Boolean).length} marked</p>
          <div className="nav-grid">
            {flat.map((x, i) => (
              <button key={x.id} className={`nav-cell ${i === cur ? 'cur' : ''} ${answers[x.id] !== undefined ? 'done' : ''} ${marked[x.id] ? 'mark' : ''}`} onClick={() => setCur(i)} aria-label={`Question ${i + 1}`}>{i + 1}</button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

// ---------- written verbal practice (TCS NQT passage recall and email writing) ----------
const WRITTEN = {
  'passage-recall': { title: 'Passage recall practice', short: 'Passage recall' },
  'email-writing': { title: 'Email writing practice', short: 'Email writing' },
  'essay-writing': { title: 'Essay writing practice', short: 'Essay writing' },
};
const wordCount = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
/** Counts down while `on`; calls `done` once at zero. Returns seconds left. */
function useCountdown(seconds, on, done) {
  const [left, setLeft] = useState(seconds);
  const fired = useRef(false);
  useEffect(() => {
    setLeft(seconds);
    fired.current = false;
  }, [seconds, on]);
  useEffect(() => {
    if (!on) return undefined;
    const t = setInterval(() => setLeft((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(t);
  }, [on]);
  useEffect(() => {
    if (on && left === 0 && !fired.current) {
      fired.current = true;
      done();
    }
  }, [on, left, done]);
  return left;
}
/** Rough check of which key points a recalled passage mentions: most of a point's longer words appear. */
const STOPW = new Set(['their', 'there', 'these', 'those', 'about', 'which', 'without', 'often', 'other', 'every', 'using', 'before', 'after', 'being', 'should', 'could', 'would']);
function covered(point, text) {
  const mine = new Set(text.toLowerCase().match(/[a-z]{4,}/g) ?? []);
  const keys = (point.toLowerCase().match(/[a-z]{5,}/g) ?? []).filter((w) => !STOPW.has(w));
  if (!keys.length) return false;
  // Same word, or the same first four letters (work / working, collect / collected).
  const hit = keys.filter((w) => mine.has(w) || [...mine].some((m) => m.slice(0, 4) === w.slice(0, 4))).length;
  return hit / keys.length >= 0.5 && (keys.length < 2 || hit >= 2);
}

/** /placements/written  Hub for the two written tasks. */
export function PrepWrittenHub() {
  const { data, error } = useJson('written.json');
  useTitle('Written practice: passage recall, email and essay');
  if (error) return <Failed />;
  if (!data) return <Loading />;
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/companies">← Company-wise preparation</Link>} title="Written practice" sub="The written tasks in company tests, with the same timers: passage recall and email writing for TCS NQT, and the short essay or email in Infosys English Writing. Write your answer, then check it against key points or a sample answer." />
      <section className="section tight">
        <div className="wrap narrow rows">
          <Link to="/placements/written/passage-recall" className="mock-card">
            <span className="mock-num" aria-hidden="true">↺</span>
            <div><b>Passage recall</b><small className="muted">{data.recall.passages.length} passages · read for {data.recall.readSeconds} s, write for {data.recall.writeSeconds} s</small></div>
            <span className="row-go" aria-hidden="true">→</span>
          </Link>
          <Link to="/placements/written/email-writing" className="mock-card">
            <span className="mock-num" aria-hidden="true">✉</span>
            <div><b>Email writing</b><small className="muted">{data.email.tasks.length} tasks · TCS NQT: {data.email.minWords}+ words in {data.email.minutes} minutes · Infosys: 10 minutes</small></div>
            <span className="row-go" aria-hidden="true">→</span>
          </Link>
          <Link to="/placements/written/essay-writing" className="mock-card">
            <span className="mock-num" aria-hidden="true">✎</span>
            <div><b>Essay writing</b><small className="muted">{data.essay.tasks.length} topics with outlines and sample essays · Infosys: {data.essay.minutes} minutes · Wipro: 20 minutes, 200–400 words</small></div>
            <span className="row-go" aria-hidden="true">→</span>
          </Link>
          <Link to="/placements/written/speaking" className="mock-card">
            <span className="mock-num" aria-hidden="true">🎙</span>
            <div><b>Spoken English</b><small className="muted">Read aloud, listen and repeat, sentence builds, story retelling and open questions (Accenture communication assessment)</small></div>
            <span className="row-go" aria-hidden="true">→</span>
          </Link>
          <p className="muted small">In the 2026 <Link to="/placements/companies/tcs-nqt">TCS NQT</Link>, the verbal section is reported to have 20 sentence completion questions, 4 passage recall tasks and 1 email, in 26 minutes. <Link to="/placements/companies/infosys">Infosys</Link> has an English Writing section: one short essay or formal email in 10 minutes.</p>
        </div>
      </section>
    </>
  );
}

/** /placements/written/:task */
export function PrepWritten() {
  const { task } = useParams();
  const meta = WRITTEN[task];
  const { data, error } = useJson('written.json');
  useTitle(meta ? meta.title : 'Page not found', { noindex: !meta });
  const [pick, setPick] = useState(null);
  if (!meta) return <Empty title="Page not found" action={<Link className="btn btn-small" to="/placements/written">Written practice</Link>} />;
  if (error) return <Failed />;
  if (!data) return <Loading />;
  const items = task === 'passage-recall' ? data.recall.passages : task === 'email-writing' ? data.email.tasks : data.essay.tasks;
  const item = items.find((x) => x.id === pick);
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/written">← Written practice</Link>} title={meta.title} sub={task === 'passage-recall' ? `Read a passage for ${data.recall.readSeconds} seconds. It then disappears, and you have ${data.recall.writeSeconds} seconds to write it in your own words.` : task === 'email-writing' ? `Write a formal email of at least ${data.email.minWords} words in ${data.email.minutes} minutes (TCS NQT) or 10 minutes (Infosys), then compare it with the checklist and a sample answer.` : `Write a short essay: Infosys gives ${data.essay.minutes} minutes (aim for ${data.essay.minWords}+ words) and Wipro 20 minutes (200–400 words). Then compare it with the checklist and a sample essay.`} />
      <section className="section tight">
        <div className="wrap narrow">
          {item ? (
            task === 'passage-recall'
              ? <RecallTask key={item.id} p={item} cfg={data.recall} onBack={() => setPick(null)} />
              : task === 'email-writing'
                ? <WriteTask key={item.id} t={item} kind="email" times={[[data.email.minutes, 'TCS NQT'], [10, 'Infosys']]} minWords={data.email.minWords} checklist={data.email.checklist} onBack={() => setPick(null)} />
                : <WriteTask key={item.id} t={item} kind="essay" times={[[data.essay.minutes, 'Infosys', data.essay.minWords], [20, 'Wipro', 200]]} minWords={data.essay.minWords} checklist={data.essay.checklist} onBack={() => setPick(null)} />
          ) : (
            <div className="rows">
              {items.map((x, i) => (
                <button key={x.id} type="button" className="mock-card written-pick" onClick={() => setPick(x.id)}>
                  <span className="mock-num">{i + 1}</span>
                  <div><b>{x.title}</b><small className="muted">{task === 'passage-recall' ? `${wordCount(x.text)} words` : task === 'email-writing' ? x.situation.slice(0, 90) + '…' : 'Outline and sample essay'}</small></div>
                  <span className="row-go" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function RecallTask({ p, cfg, onBack }) {
  const [phase, setPhase] = useState('ready'); // ready → read → write → review
  const [text, setText] = useState('');
  const toWrite = useCallback(() => setPhase('write'), []);
  const toReview = useCallback(() => { track('written_submit', { kind: 'passage_recall' }); setPhase('review'); }, []);
  const readLeft = useCountdown(cfg.readSeconds, phase === 'read', toWrite);
  const writeLeft = useCountdown(cfg.writeSeconds, phase === 'write', toReview);
  const hits = phase === 'review' ? p.points.map((pt) => covered(pt, text)) : [];
  return (
    <div className="panel written">
      <div className="written-head"><b>{p.title}</b>{phase === 'read' ? <span className={`timer ${readLeft <= 5 ? 'urgent' : ''}`}>Read · {fmtTime(readLeft)}</span> : phase === 'write' ? <span className={`timer ${writeLeft <= 15 ? 'urgent' : ''}`}>Write · {fmtTime(writeLeft)}</span> : null}</div>
      {phase === 'ready' ? (
        <>
          <p>When you start, the passage appears for {cfg.readSeconds} seconds. Focus on the main idea and three or four key facts.</p>
          <div className="written-actions"><button type="button" className="btn btn-small" onClick={() => setPhase('read')}>Start reading</button><button type="button" className="btn btn-ghost btn-small" onClick={onBack}>Choose another</button></div>
        </>
      ) : null}
      {phase === 'read' ? (
        <>
          <p className="written-passage">{p.text}</p>
          <div className="written-actions"><button type="button" className="btn btn-ghost btn-small" onClick={toWrite}>I'm ready to write</button></div>
        </>
      ) : null}
      {phase === 'write' ? (
        <>
          <label className="muted small" htmlFor="recall-text">Write the passage in your own words</label>
          <textarea id="recall-text" className="written-box" rows={7} value={text} onChange={(e) => setText(e.target.value)} autoFocus spellCheck={false} />
          <div className="written-actions"><span className="muted small">{wordCount(text)} words</span><button type="button" className="btn btn-small" onClick={toReview}>Submit</button></div>
        </>
      ) : null}
      {phase === 'review' ? (
        <>
          <h3>Your answer</h3>
          <p className="written-answer">{text.trim() || <span className="muted">(nothing written)</span>}</p>
          <h3>Key points</h3>
          <ul className="written-points">{p.points.map((pt, i) => <li key={pt} className={hits[i] ? 'hit' : ''}><span aria-hidden="true">{hits[i] ? '✓' : '○'}</span> {pt}</li>)}</ul>
          <p className="muted small">✓ marks points your answer seems to mention ({hits.filter(Boolean).length} of {p.points.length}). It is only a word match, so judge for yourself: the idea matters, not the exact words.</p>
          <h3>The passage</h3>
          <p className="written-passage">{p.text}</p>
          <div className="written-actions"><button type="button" className="btn btn-small" onClick={onBack}>Try another passage</button></div>
        </>
      ) : null}
    </div>
  );
}

/** Timed email or essay: write, then compare with a checklist and a sample answer. */
function WriteTask({ t, kind, times, minWords: defaultWords, checklist, onBack }) {
  const [phase, setPhase] = useState('ready'); // ready → write → review
  const [minutes, setMinutes] = useState(times[0][0]);
  const [minWords, setMinWords] = useState(defaultWords);
  const [text, setText] = useState('');
  const [ticks, setTicks] = useState({});
  const toReview = useCallback(() => { track('written_submit', { kind: kind || 'writing' }); setPhase('review'); }, [kind]);
  const left = useCountdown(minutes * 60, phase === 'write', toReview);
  const words = wordCount(text);
  const what = kind === 'email' ? 'email' : 'essay';
  return (
    <div className="panel written">
      <div className="written-head"><b>{t.title}</b>{phase === 'write' ? <span className={`timer ${left < 60 ? 'urgent' : ''}`}>{fmtTime(left)}</span> : null}</div>
      {kind === 'email' ? (
        <>
          <p>{t.situation}</p>
          <p className="muted small"><b>Include:</b></p>
          <ul className="tips">{t.include.map((x) => <li key={x}>{x}</li>)}</ul>
        </>
      ) : (
        <>
          <p>Write a short essay on this topic.</p>
          <p className="muted small"><b>A possible outline:</b></p>
          <ul className="tips">{t.outline.map((x) => <li key={x}>{x}</li>)}</ul>
        </>
      )}
      {phase === 'ready' ? (
        <div className="written-actions">
          {times.map(([m, label, words]) => (
            <button key={label} type="button" className="btn btn-small" onClick={() => { setMinutes(m); setMinWords(words ?? defaultWords); setPhase('write'); }}>Start: {label} ({m} min{words ? `, ${words}+ words` : ''})</button>
          ))}
          <button type="button" className="btn btn-ghost btn-small" onClick={onBack}>Choose another</button>
        </div>
      ) : null}
      {phase === 'write' ? (
        <>
          <label className="muted small" htmlFor="write-text">Your {what}</label>
          <textarea id="write-text" className="written-box" rows={12} value={text} onChange={(e) => setText(e.target.value)} autoFocus placeholder={kind === 'email' ? 'Subject: …\n\nDear …,' : ''} />
          <div className="written-actions"><span className={`small ${words >= minWords ? 'ok' : 'muted'}`}>{words} / {minWords} words</span><button type="button" className="btn btn-small" onClick={toReview}>Submit</button></div>
        </>
      ) : null}
      {phase === 'review' ? (
        <>
          <h3>Your {what} <span className={`small ${words >= minWords ? 'ok' : 'warn'}`}>({words} words{words < minWords ? `, below the ${minWords}-word target` : ''})</span></h3>
          <pre className="written-answer">{text.trim() || '(nothing written)'}</pre>
          <h3>Check your {what}</h3>
          <ul className="written-points">
            {checklist.map((x) => (
              <li key={x}><label><input type="checkbox" checked={!!ticks[x]} onChange={(e) => setTicks({ ...ticks, [x]: e.target.checked })} /> {x}</label></li>
            ))}
          </ul>
          <h3>A sample answer</h3>
          <pre className="written-answer sample">{t.sample}</pre>
          <p className="muted small">Yours does not need to match it. Any clear, well-organised {what} that covers the points and reaches about {minWords} words is a good answer.</p>
          <div className="written-actions"><button type="button" className="btn btn-small" onClick={onBack}>Try another {kind === 'email' ? 'task' : 'topic'}</button></div>
        </>
      ) : null}
    </div>
  );
}

// ---------- spoken English practice (Accenture communication assessment and similar tests) ----------
/** Reads text with the browser's speech voice (Indian English if available). Returns false if unsupported. */
function speak(text, onEnd) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  u.voice = voices.find((v) => v.lang === 'en-IN') ?? voices.find((v) => v.lang?.startsWith('en')) ?? null;
  u.lang = u.voice?.lang ?? 'en-IN';
  u.rate = 0.95;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
  return true;
}
/** Records from the microphone for up to `seconds`; the audio stays in the browser as an object URL. */
function useRecorder(seconds) {
  const [state, setState] = useState('idle'); // idle | recording | done | blocked | unsupported
  const [url, setUrl] = useState(null);
  const [left, setLeft] = useState(seconds);
  const rec = useRef(null);
  const timer = useRef(null);
  const stop = useCallback(() => {
    clearInterval(timer.current);
    if (rec.current && rec.current.state !== 'inactive') rec.current.stop();
  }, []);
  const start = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setState('unsupported');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(new Blob(chunks, { type: r.mimeType })); });
        setState('done');
      };
      rec.current = r;
      r.start();
      setLeft(seconds);
      setState('recording');
      timer.current = setInterval(() => setLeft((x) => { if (x <= 1) { stop(); return 0; } return x - 1; }), 1000);
    } catch {
      setState('blocked');
    }
  }, [seconds, stop]);
  useEffect(() => () => { clearInterval(timer.current); if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); window.speechSynthesis?.cancel(); }, []);
  return { state, url, left, start, stop };
}

const SPEAK_TASKS = {
  read: { title: 'Read aloud', how: 'Read the sentence aloud clearly, at a natural pace.', seconds: 15 },
  repeat: { title: 'Listen and repeat', how: 'Listen to the sentence, then say exactly the same sentence.', seconds: 12 },
  build: { title: 'Sentence builds', how: 'Listen to three phrases in a jumbled order, then say them as one correct sentence.', seconds: 12 },
  retell: { title: 'Story retelling', how: 'Listen to a short story, then retell it in your own words.', seconds: 45 },
  open: { title: 'Open question', how: 'Answer the question in about 45 seconds.', seconds: 45 },
};

/** /placements/written/speaking */
export function PrepSpeaking() {
  const { data, error } = useJson('written.json');
  useTitle('Spoken English practice for the Accenture communication assessment');
  const [task, setTask] = useState(null);
  const [n, setN] = useState(0);
  if (error) return <Failed />;
  if (!data) return <Loading />;
  const S = data.speaking;
  const lists = { read: S.readAloud, repeat: S.repeat, build: S.builds, retell: S.stories, open: S.questions };
  const items = task ? lists[task] : [];
  const item = items[n % (items.length || 1)];
  return (
    <>
      <PageHero eyebrow={<Link to="/placements/written">← Written practice</Link>} title="Spoken English practice" sub="For Accenture's communication assessment and other AI-graded speaking tests. The page reads prompts aloud; you record yourself and play it back. Recordings stay on your device and are never uploaded." />
      <section className="section tight">
        <div className="wrap narrow">
          {!task ? (
            <div className="rows">
              {Object.entries(SPEAK_TASKS).map(([k, t], i) => (
                <button key={k} type="button" className="mock-card written-pick" onClick={() => { setTask(k); setN(0); }}>
                  <span className="mock-num">{i + 1}</span>
                  <div><b>{t.title}</b><small className="muted">{t.how} {lists[k].length} items.</small></div>
                  <span className="row-go" aria-hidden="true">→</span>
                </button>
              ))}
              <p className="muted small">Use headphones and a quiet room, as in the real test. Speaking is scored on pronunciation, fluency and correct sentences, so speak clearly and steadily rather than fast.</p>
            </div>
          ) : (
            <SpeakItem key={`${task}-${n}`} task={task} item={item} index={n % items.length} total={items.length} onNext={() => setN(n + 1)} onBack={() => setTask(null)} />
          )}
        </div>
      </section>
    </>
  );
}

function SpeakItem({ task, item, index, total, onNext, onBack }) {
  const t = SPEAK_TASKS[task];
  const r = useRecorder(t.seconds);
  const [played, setPlayed] = useState(false);
  const [noVoice, setNoVoice] = useState(false);
  const heard = task === 'repeat' || task === 'build' || task === 'retell';
  const audioText = task === 'repeat' ? item : task === 'build' ? item[0].join('. ') : task === 'retell' ? item.text : task === 'open' ? item.q : null;
  const play = () => { if (!speak(audioText, () => setPlayed(true))) { setNoVoice(true); setPlayed(true); } };
  const reveal = r.state === 'done';
  return (
    <div className="panel written">
      <div className="written-head"><b>{t.title} · {index + 1} of {total}</b>{r.state === 'recording' ? <span className={`timer ${r.left <= 5 ? 'urgent' : ''}`}>● {fmtTime(r.left)}</span> : null}</div>
      <p className="muted small">{t.how}</p>
      {task === 'read' ? <p className="written-passage">{item}</p> : null}
      {task === 'open' ? <p className="written-passage">{item.q}</p> : null}
      {heard ? (
        <div className="written-actions">
          <button type="button" className="btn btn-ghost btn-small" onClick={play}>{played ? 'Play again' : 'Play'}</button>
          <span className="muted small">{noVoice ? 'Your browser cannot read aloud, so the text is shown below.' : 'In the real test you hear it only once.'}</span>
        </div>
      ) : null}
      {heard && noVoice && !reveal ? <p className="written-passage">{task === 'build' ? item[0].join(' / ') : task === 'retell' ? item.text : item}</p> : null}
      {r.state === 'unsupported' ? <p className="note">This browser cannot record audio. Practise by speaking aloud, then compare with the answer.</p> : null}
      {r.state === 'blocked' ? <p className="note">Microphone access was blocked. Allow it in your browser settings to record, or just speak aloud and compare.</p> : null}
      <div className="written-actions">
        {r.state === 'recording'
          ? <button type="button" className="btn btn-small" onClick={r.stop}>Stop</button>
          : <button type="button" className="btn btn-small" disabled={heard && !played && !noVoice} onClick={r.start}>{r.state === 'done' ? 'Record again' : `Record (${t.seconds} s)`}</button>}
        {r.state === 'unsupported' || r.state === 'blocked' ? <button type="button" className="btn btn-ghost btn-small" onClick={onNext}>Next</button> : null}
      </div>
      {reveal ? (
        <>
          <h3>Your recording</h3>
          <audio controls src={r.url} className="speak-audio" />
          {task === 'repeat' ? <><h3>The sentence</h3><p className="written-passage">{item}</p></> : null}
          {task === 'build' ? <><h3>Correct sentence</h3><p className="written-passage">{item[1]}</p></> : null}
          {task === 'retell' ? <><h3>Key points to include</h3><ul className="written-points">{item.points.map((p) => <li key={p}>○ {p}</li>)}</ul><h3>The story</h3><p className="written-passage">{item.text}</p></> : null}
          {task === 'open' ? <p className="muted small"><b>Tip:</b> {item.tip}</p> : null}
          <p className="muted small">Listen back: was every word clear, did you pause in the right places, and did you finish complete sentences?</p>
          <div className="written-actions"><button type="button" className="btn btn-small" onClick={onNext}>Next</button><button type="button" className="btn btn-ghost btn-small" onClick={onBack}>Other tasks</button></div>
        </>
      ) : (
        <div className="written-actions"><button type="button" className="btn btn-ghost btn-small" onClick={onBack}>Other tasks</button></div>
      )}
    </div>
  );
}
