/**
 * A stand-in for the Judge0 server, for testing on this computer only (never deployed).
 * Speaks the small part of Judge0's API that netlify/functions/judge.mjs uses
 * (POST /submissions/batch, GET /submissions/batch?tokens=…) and runs code with the local
 * compilers (clang, clang++, javac/java, python3, node). No sandbox: run only your own code.
 *
 *   node scripts/local-judge.mjs          # listens on http://localhost:2358
 */
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const LANG = {
  50: { file: 'main.c', build: ['clang', ['-O2', '-w', '-o', 'main', 'main.c', '-lm']], run: ['./main', []] },
  54: { file: 'main.cpp', build: ['clang++', ['-std=c++17', '-O2', '-w', '-o', 'main', 'main.cpp']], run: ['./main', []] },
  62: { file: 'Main.java', build: ['javac', ['Main.java']], run: ['java', ['-Xss64m', 'Main']] },
  71: { file: 'main.py', run: ['python3', ['-I', 'main.py']] },
  63: { file: 'main.js', run: ['node', ['main.js']] },
  93: { file: 'main.js', run: ['node', ['main.js']] },
};
const STATUS = { 3: 'Accepted', 5: 'Time Limit Exceeded', 6: 'Compilation Error', 11: 'Runtime Error (NZEC)' };
const subs = new Map();

function exec(cmd, args, { cwd, input = '', timeout }) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const p = spawn(cmd, args, { cwd, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } });
    let out = '', err = '', killed = false;
    const timer = setTimeout(() => { killed = true; p.kill('SIGKILL'); }, timeout);
    p.stdout.on('data', (d) => { if (out.length < 1e6) out += d; });
    p.stderr.on('data', (d) => { if (err.length < 1e5) err += d; });
    p.on('close', (code) => { clearTimeout(timer); resolve({ code, out, err, killed, ms: Date.now() - t0 }); });
    p.stdin.on('error', () => {});
    p.stdin.end(input);
  });
}

async function process1(token, { language_id, source_code, stdin, cpu_time_limit = 3 }) {
  const lang = LANG[language_id];
  const s = subs.get(token);
  if (!lang) return Object.assign(s, { status: { id: 13, description: 'Internal Error' } });
  const dir = mkdtempSync(join(tmpdir(), 'judge-'));
  try {
    writeFileSync(join(dir, lang.file), Buffer.from(source_code, 'base64'));
    if (lang.build) {
      const b = await exec(lang.build[0], lang.build[1], { cwd: dir, timeout: 20000 });
      if (b.code !== 0) return Object.assign(s, { status: { id: 6, description: STATUS[6] }, compile_output: Buffer.from(b.err || b.out).toString('base64') });
    }
    const r = await exec(lang.run[0], lang.run[1], { cwd: dir, input: Buffer.from(stdin ?? '', 'base64'), timeout: cpu_time_limit * 1000 });
    const id = r.killed ? 5 : r.code !== 0 ? 11 : 3;
    Object.assign(s, { status: { id, description: STATUS[id] }, stdout: Buffer.from(r.out).toString('base64'), stderr: Buffer.from(r.err).toString('base64'), time: (r.ms / 1000).toFixed(3), memory: null });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const send = (code, body) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  if (url.pathname === '/languages') return send(200, [{ id: 50, name: 'C (GCC 9.2.0)' }, { id: 54, name: 'C++ (GCC 9.2.0)' }, { id: 62, name: 'Java (OpenJDK 13.0.1)' }, { id: 71, name: 'Python (3.8.1)' }, { id: 63, name: 'JavaScript (Node.js 12.14.0)' }, { id: 93, name: 'JavaScript (Node.js 18.15.0)' }]);
  if (url.pathname !== '/submissions/batch') return send(404, { error: 'not found' });
  if (req.method === 'POST') {
    let raw = ''; for await (const c of req) raw += c;
    const list = JSON.parse(raw).submissions ?? [];
    const out = list.map((sub) => {
      const token = randomUUID();
      subs.set(token, { token, status: { id: 2, description: 'Processing' } });
      process1(token, sub);
      return { token };
    });
    return send(201, out);
  }
  const tokens = (url.searchParams.get('tokens') ?? '').split(',');
  return send(200, { submissions: tokens.map((t) => subs.get(t) ?? null) });
}).listen(2358, '127.0.0.1', () => console.log('local judge on http://localhost:2358 (this computer only)'));
