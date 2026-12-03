import { useEffect, useState } from 'react';

import CodeEditor from './CodeEditor';
import { LANGUAGES, STARTERS, judgeReady, runTests, warmPython } from '../lib/judge';

const LAST_LANG = 'oua-code-lang';
const codeKey = (pid, lang) => `oua-code-${pid}-${lang}`;
const load = (k, fallback) => { try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
const short = (s, n = 600) => (s && s.length > n ? `${s.slice(0, n)}\n… (${s.length - n} more characters)` : s);

const VERDICT = {
  pass: ['✓', 'Passed'],
  fail: ['✗', 'Wrong answer'],
  error: ['!', 'Error while running'],
  tle: ['⏱', 'Too slow (time limit)'],
  compile: ['!', 'Did not compile'],
  ran: ['›', 'Output'],
  skipped: ['–', 'Not run (stopped after a time-out)'],
};

/**
 * Editor with Run (the examples, or your own input) and Submit (all test cases).
 * onResult({ passed, total }) is called after every Submit (used by the timed coding papers).
 */
export default function CodeRunner({ problem, onResult }) {
  const [lang, setLang] = useState(() => load(LAST_LANG, 'python'));
  const [code, setCode] = useState(() => load(codeKey(problem.id, load(LAST_LANG, 'python')), STARTERS[load(LAST_LANG, 'python')]));
  const [server, setServer] = useState(null);
  const [busy, setBusy] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [custom, setCustom] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const [tab, setTab] = useState('case'); // console tab: the test input, or the result
  const [caseNo, setCaseNo] = useState(0);

  useEffect(() => { judgeReady().then(setServer); }, []);
  useEffect(() => { if (lang === 'python' && server === false) warmPython(); }, [lang, server]);
  // A new problem (the next tab of a coding paper) loads that problem's saved code.
  useEffect(() => { setCode(load(codeKey(problem.id, lang), STARTERS[lang])); setResults(null); setError(''); setTab('case'); setCaseNo(0); setUseCustom(false); }, [problem.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const meta = LANGUAGES.find((l) => l.id === lang) ?? LANGUAGES[0];
  const blocked = server === false && !meta.browser;

  function pickLang(next) {
    save(codeKey(problem.id, lang), code);
    save(LAST_LANG, next);
    setLang(next);
    setCode(load(codeKey(problem.id, next), STARTERS[next]));
    setResults(null);
    setError('');
  }
  function edit(next) {
    setCode(next);
    save(codeKey(problem.id, lang), next);
  }
  function reset() {
    if (!window.confirm('Replace your code with the starting template?')) return;
    edit(STARTERS[lang]);
  }

  async function go(kind) {
    setError('');
    setResults(null);
    setTab('result');
    let tests;
    if (kind === 'run') {
      tests = useCustom ? [{ in: custom }] : problem.samples.map((s) => ({ in: s.in, out: s.out, shown: true }));
    } else {
      setBusy('Loading the test cases…');
      const all = await fetch(`/data/placements/coding-tests/${problem.id}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      tests = (all ?? problem.samples).map((t, i) => ({ ...t, shown: i < problem.samples.length }));
    }
    setBusy(kind === 'run' ? 'Running…' : `Checking ${tests.length} test cases…`);
    try {
      const res = await runTests(lang, code, tests, {
        onProgress: (i, n) => setBusy(lang === 'python' && i === 0 ? 'Starting Python (the first time takes a few seconds)…' : `Running test ${i + 1} of ${n}…`),
      });
      const merged = res.map((r, i) => ({ ...r, input: tests[i].in, shown: tests[i].shown }));
      setResults({ kind, list: merged });
      if (kind === 'submit') onResult?.({ passed: merged.filter((r) => r.verdict === 'pass').length, total: merged.length });
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setBusy('');
    }
  }

  const passed = results?.list.filter((r) => r.verdict === 'pass').length ?? 0;
  const firstCompile = results?.list.find((r) => r.verdict === 'compile');

  const samples = problem.samples;
  const sample = samples[caseNo];
  const pickCase = (n) => { setCaseNo(n); setUseCustom(n === 'custom'); };

  return (
    <div className="runner lc-runner">
      <div className="lc-strip">
        <span className="lc-strip-title">{'</>'} Code</span>
        <div className="lc-strip-right">
          <label className="runner-lang">
            <span className="sr-only">Language</span>
            <select value={lang} onChange={(e) => pickLang(e.target.value)} aria-label="Language">
              {LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.label}{server === false && !l.browser ? ' (soon)' : ''}</option>)}
            </select>
          </label>
          <button type="button" className="btn btn-ghost btn-small" onClick={reset}>Reset</button>
        </div>
      </div>
      {blocked ? <p className="soon-note small">{meta.label} runs on our judge server, which is being set up. You can write your code now; Python and JavaScript already run.</p> : null}
      <CodeEditor value={code} onChange={edit} language={lang} label={`${meta.label} code for ${problem.title}`} />
      <div className="lc-console">
        <div className="lc-strip">
          <div className="lc-tabs" role="tablist" aria-label="Console">
            <button type="button" role="tab" aria-selected={tab === 'case'} className={tab === 'case' ? 'on' : ''} onClick={() => setTab('case')}>Testcase</button>
            <button type="button" role="tab" aria-selected={tab === 'result'} className={tab === 'result' ? 'on' : ''} onClick={() => setTab('result')}>
              Result{results ? <span className={`lc-dot ${passed === results.list.length ? 'good' : 'bad'}`} aria-hidden="true" /> : null}
            </button>
          </div>
          <div className="lc-strip-right">
            {busy ? <span className="muted small lc-busy" aria-live="polite">{busy}</span> : null}
            <button type="button" className="btn btn-ghost btn-small" disabled={Boolean(busy) || blocked} onClick={() => go('run')}>▶ Run</button>
            <button type="button" className="btn btn-glow btn-small" disabled={Boolean(busy) || blocked} onClick={() => go('submit')}>Submit</button>
          </div>
        </div>
        <div className="lc-console-body">
          {tab === 'case' ? (
            <>
              <div className="chips lc-cases" role="tablist" aria-label="Test input">
                {samples.map((_, i) => <button key={i} type="button" role="tab" aria-selected={caseNo === i} className={`chip ${caseNo === i ? 'on' : ''}`} onClick={() => pickCase(i)}>Case {i + 1}</button>)}
                <button type="button" role="tab" aria-selected={caseNo === 'custom'} className={`chip ${caseNo === 'custom' ? 'on' : ''}`} onClick={() => pickCase('custom')}>Your own input</button>
              </div>
              {caseNo === 'custom' ? (
                <textarea className="runner-input" rows={4} value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Type the input exactly as the problem describes it, then press Run" spellCheck="false" />
              ) : (
                <div className="sample-io">
                  <div><span className="muted small">Input</span><pre className="code"><code>{sample.in}</code></pre></div>
                  <div><span className="muted small">Expected output</span><pre className="code"><code>{sample.out}</code></pre></div>
                </div>
              )}
              <p className="muted small">Run checks the examples (or your own input). Submit checks every hidden test case.</p>
            </>
          ) : (
            <div className="runner-results" aria-live="polite">
              {error ? <p className="runner-error" role="alert">{error}</p> : null}
              {!results && !error ? <p className="muted lc-empty">{busy || 'Press Run to try the examples, or Submit to check all test cases. Results appear here.'}</p> : null}
              {results ? (
                <>
                  {results.kind === 'submit' || results.list[0]?.expected !== undefined ? (
                    <p className={`runner-score ${passed === results.list.length ? 'good' : ''}`}>
                      {passed === results.list.length ? '✓ ' : ''}{passed} of {results.list.length} {results.kind === 'submit' ? 'test cases' : 'examples'} passed
                    </p>
                  ) : null}
                  {firstCompile ? <pre className="code runner-log">{short(firstCompile.error, 2000)}</pre> : (
                    <ol className="runner-list">
                      {results.list.map((r, i) => {
                        const [icon, label] = VERDICT[r.verdict];
                        const open = (r.verdict !== 'pass' && r.verdict !== 'skipped') || results.kind === 'run';
                        return (
                          <li key={i} className={`runner-case is-${r.verdict}`}>
                            <div className="runner-case-head"><span aria-hidden="true">{icon}</span> {r.shown ? `Example ${i + 1}` : `Test ${i + 1}`}: {label}{r.time != null ? <span className="muted small"> · {Number(r.time).toFixed(2)} s</span> : null}</div>
                            {open ? (
                              <div className="sample-io">
                                <div><span className="muted small">Input</span><pre className="code"><code>{short(r.input)}</code></pre></div>
                                {r.expected !== undefined ? <div><span className="muted small">Expected</span><pre className="code"><code>{short(r.expected)}</code></pre></div> : null}
                                <div><span className="muted small">Your output</span><pre className="code"><code>{short(r.got) || ' '}</code></pre></div>
                                {r.error ? <div className="runner-err-cell"><span className="muted small">Error</span><pre className="code runner-log"><code>{short(r.error, 1200)}</code></pre></div> : null}
                              </div>
                            ) : null}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </>
              ) : null}
            </div>
          )}
          <p className="muted small lc-foot">{server ? 'Code runs on our judge server.' : 'Python and JavaScript run in your browser; nothing is uploaded.'} Your code is saved on this device.</p>
        </div>
      </div>
    </div>
  );
}
