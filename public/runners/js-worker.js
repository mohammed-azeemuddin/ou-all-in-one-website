/* Runs a student's JavaScript (Node-style) in the browser, in a worker, with the test input as stdin.
   Supports the usual ways of reading input in coding tests: require('fs').readFileSync(0),
   require('readline'), process.stdin.on('data'/'end'), and prompt()-style readLine(). */
self.onmessage = (e) => {
  const { source, stdin } = e.data;
  let out = '';
  const write = (s) => { out += s; if (out.length > 1e6) throw new Error('Output too long'); };
  const fmt = (args) => args.map((a) => (typeof a === 'string' ? a : (() => { try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch { return String(a); } })())).join(' ');
  const lines = stdin.split('\n');
  let lineIdx = 0;
  const listeners = { data: [], end: [], line: [], close: [] };
  const fakeConsole = { log: (...a) => write(fmt(a) + '\n'), error: () => {}, warn: () => {}, info: (...a) => write(fmt(a) + '\n') };
  const process = {
    stdin: { on: (ev, fn) => { (listeners[ev] ??= []).push(fn); return process.stdin; }, setEncoding() {}, resume() {} },
    stdout: { write: (s) => { write(String(s)); return true; } },
    argv: ['node', 'main.js'], env: {}, exit: () => { throw { __exit: true }; },
  };
  const require = (name) => {
    if (name === 'fs') return { readFileSync: () => stdin };
    if (name === 'readline') {
      return {
        createInterface: () => {
          const rl = { on: (ev, fn) => { (listeners[ev] ??= []).push(fn); return rl; }, close() {}, question: (q, fn) => fn(lines[lineIdx++] ?? '') };
          rl[Symbol.asyncIterator] = async function* () { for (const l of (stdin.endsWith('\n') ? stdin.slice(0, -1) : stdin).split('\n')) yield l; };
          return rl;
        },
      };
    }
    throw new Error(`Cannot use the module "${name}" here`);
  };
  const readLine = () => lines[lineIdx++] ?? '';
  const t0 = performance.now();
  const finish = (error) => self.postMessage({ stdout: out, error: error || '', time: (performance.now() - t0) / 1000 });
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function('require', 'process', 'console', 'readLine', 'gets', 'prompt', `"use strict";\n${source}`);
    const r = fn(require, process, fakeConsole, readLine, readLine, readLine);
    // Feed event-style readers after the program has registered them.
    for (const f of listeners.data) f(stdin);
    for (const l of (stdin.endsWith('\n') ? stdin.slice(0, -1) : stdin).split('\n')) for (const f of listeners.line) f(l);
    for (const f of [...listeners.end, ...listeners.close]) f();
    if (r && typeof r.then === 'function') r.then(() => finish(), (err) => finish(String(err?.stack || err))); else setTimeout(() => finish(), 0);
  } catch (err) {
    if (err && err.__exit) finish(); else finish(String(err && err.stack ? err.stack.split('\n').slice(0, 4).join('\n') : err));
  }
};
