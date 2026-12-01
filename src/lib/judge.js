/**
 * Running and checking code for the coding practice pages.
 * C, C++ and Java (and the other two when it is set up) run on our judge server through
 * /api/judge (netlify/functions/judge.mjs). Python and JavaScript can also run in the browser,
 * so they work even before the judge server exists or if it is busy.
 */
export const LANGUAGES = [
  { id: 'python', label: 'Python 3', browser: true },
  { id: 'cpp', label: 'C++', browser: false },
  { id: 'java', label: 'Java', browser: false },
  { id: 'c', label: 'C', browser: false },
  { id: 'javascript', label: 'JavaScript', browser: true },
];

export const STARTERS = {
  python: 'import sys\n\ndata = sys.stdin.read().split()\n# Write your solution here and print the answer.\n',
  cpp: '#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // Read the input with cin and print the answer with cout.\n\n    return 0;\n}\n',
  java: 'import java.util.*;\nimport java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        // Read lines with br.readLine() and print the answer with System.out.println.\n\n    }\n}\n',
  c: '#include <stdio.h>\n\nint main(void) {\n    // Read the input with scanf and print the answer with printf.\n\n    return 0;\n}\n',
  javascript: "const input = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Write your solution here and print the answer with console.log.\n",
};

/** Same output = same lines, ignoring spaces at line ends and blank lines at the end. */
export const normalise = (s) => (s ?? '').replace(/\x1b\[[0-9;]*m/g, '').replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

let serverReady = null;
/** Is the judge server set up? Asked once per page load. */
export function judgeReady() {
  if (!serverReady) {
    serverReady = fetch('/api/judge', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { ready: false }))
      .then((d) => Boolean(d.ready))
      .catch(() => false);
  }
  return serverReady;
}

// ---------- browser runners (one worker per language, reused) ----------
const workers = {};
function worker(lang) {
  if (!workers[lang]) workers[lang] = new Worker(`/runners/${lang === 'python' ? 'py' : 'js'}-worker.js`);
  return workers[lang];
}
function runInBrowser(lang, source, stdin, limitSec) {
  return new Promise((resolve) => {
    const w = worker(lang);
    // Python's first run includes downloading Pyodide, so allow longer before calling it a time-out.
    const firstPy = lang === 'python' && !w.warmed;
    const timer = setTimeout(() => {
      w.terminate();
      delete workers[lang];
      resolve({ status: 'Time Limit Exceeded', stdout: '', error: '' });
    }, (firstPy ? 60 : limitSec) * 1000);
    w.onmessage = (e) => {
      if (e.data.warm) { w.warmed = true; return; } // the early download finished; the run's answer comes next
      clearTimeout(timer);
      w.warmed = !e.data.loadFailed;
      const { stdout, error, time, loadFailed } = e.data;
      resolve({ status: loadFailed ? 'Could not start' : error ? 'Runtime Error' : 'Ran', stdout: stdout ?? '', error: error ?? '', time });
    };
    w.postMessage({ source, stdin });
  });
}
/** Starts downloading Python early (when the student picks Python), so the first run is quick. */
export function warmPython() {
  const w = worker('python');
  if (!w.warmed && !w.warming) {
    w.warming = true;
    w.onmessage = () => { w.warmed = true; };
    w.postMessage({ warm: true });
  }
}

// ---------- judge server ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function runOnServer(lang, source, stdins) {
  const results = [];
  for (let i = 0; i < stdins.length; i += 12) {
    const chunk = stdins.slice(i, i + 12);
    const res = await fetch('/api/judge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language: lang, source, stdins: chunk }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `The judge server is not available (${res.status}).`);
    let done = null;
    for (let t = 0; t < 60 && !done; t++) {
      await sleep(t < 5 ? 500 : 1000);
      const r = await fetch(`/api/judge?tokens=${data.tokens.join(',')}`, { cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'The judge server stopped answering.');
      if (d.results.every((x) => x.statusId > 2)) done = d.results;
    }
    if (!done) throw new Error('The judge server is busy. Try again in a minute.');
    results.push(...done.map((x) => ({
      status: x.statusId === 3 ? 'Ran' : x.status,
      stdout: x.stdout,
      error: x.compile || x.stderr || '',
      compileError: x.statusId === 6,
      time: x.time,
    })));
  }
  return results;
}

/**
 * Runs `source` on each test and checks the output.
 * tests: [{ in, out? }] (no `out`: just show what the program printed, for custom input).
 * Returns [{ verdict: 'pass'|'fail'|'error'|'tle'|'compile'|'ran', got, expected, error, time }].
 */
export async function runTests(lang, source, tests, { onProgress } = {}) {
  const meta = LANGUAGES.find((l) => l.id === lang);
  const useServer = await judgeReady();
  if (!useServer && !meta.browser) throw new Error(`${meta.label} runs on our judge server, which is being set up. Python and JavaScript work now.`);
  let raw;
  if (useServer) {
    try {
      raw = await runOnServer(lang, source, tests.map((t) => t.in));
    } catch (err) {
      if (!meta.browser) throw err;
      raw = null; // the server had a problem: Python and JavaScript can still run in the browser
    }
  }
  if (!raw) {
    raw = [];
    for (let i = 0; i < tests.length; i++) {
      onProgress?.(i, tests.length);
      const r = await runInBrowser(lang, source, tests[i].in, lang === 'python' ? 5 : 3);
      raw.push(r);
      if (r.status === 'Could not start') break;
      // A program that runs out of time on one test almost always does on the rest: stop waiting.
      if (r.status === 'Time Limit Exceeded') {
        while (raw.length < tests.length) raw.push({ status: 'Not run', stdout: '', error: '' });
        break;
      }
    }
  }
  return tests.map((t, i) => {
    const r = raw[i] ?? raw[raw.length - 1] ?? { status: 'Runtime Error', stdout: '', error: 'Not run' };
    let verdict;
    if (r.status === 'Not run') verdict = 'skipped';
    else if (r.compileError) verdict = 'compile';
    else if (r.status === 'Time Limit Exceeded') verdict = 'tle';
    else if (r.status !== 'Ran') verdict = 'error';
    else if (t.out === undefined) verdict = 'ran';
    else verdict = normalise(r.stdout) === normalise(t.out) ? 'pass' : 'fail';
    return { verdict, got: r.stdout, expected: t.out, error: r.error, time: r.time };
  });
}
