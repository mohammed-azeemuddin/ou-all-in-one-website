# Handoff: deploy the C / C++ / Java judge, then build the exam platform

Written 1 Dec 2026 at the end of a long session. Read this first, then `JUDGE-SETUP.md`.
Owner: runs OU All In One (ouallinone.com). Website repo = this folder (Vite + React, prerendered, Netlify, deploys on push to `master`). App repo = `/Users/azeem/Desktop/ou-all-in-one` (Expo). Progress log for all work: `/Users/azeem/Desktop/ou-all-in-one/progress.md` (add an entry for everything you do, unprompted).

## What the owner wants next
1. **First:** put C, C++ and Java compilers live on the website (a real judge server, not just the in-browser Python/JavaScript).
2. **Then:** build the exam platform (live timed mock tests, at least 300 students at the same time, with a code editor for C, C++, Java, Python, JavaScript). Plan agreed earlier: build the editor on the website first (done, phase 1), then the exam-day platform (phase 2).

## State right now (all deployed, website commit e2fcdd9 on `master`, working tree clean)
- Code editor + test runner on every coding problem and on timed coding papers (Prep page): `src/pages/Prep.jsx` (SplitPane: problem left, editor right, CodingRunner), `src/components/CodeRunner.jsx`, `src/components/CodeEditor.jsx`, `src/lib/judge.js`.
- **Python and JavaScript run in the student's browser** (Pyodide and a JS worker at `public/runners/js-worker.js`), no server. Time-outs stop after the first one.
- **C, C++, Java need a Judge0 server.** The site talks to it through the Netlify function `netlify/functions/judge.mjs` (`GET /api/judge` -> `{ready}`; POST submits one run per test input; GET with `?tokens=` polls). It reads two Netlify env vars: `JUDGE_URL` and `JUDGE_TOKEN`. Until `JUDGE_URL` is set the editor shows C, C++, Java as "(soon)". Live check at last deploy: `GET /api/judge` returned 200 `{ready:false}`.
- Limits in the function: source 64 KB, input 256 KB, max 12 tests, 3 s CPU / 6 s wall / 256 MB. It picks the newest GCC / JDK language ids from the server's `/languages`.
- Test data: 104 problems in `content/placements/coding.mjs` with hidden tests (served under `/data/placements/coding-tests/`). Scripts: `scripts/coding-tests.py` (makes tests from reference solutions), `scripts/check-coding.py` (reference solutions vs brute force).
- Local stand-ins for testing (not needed in production): `local-judge.mjs` (fake judge on 127.0.0.1:2358), `dev-api.mjs` (serves `/api/*` on 8888); `.claude/launch.json` in the app repo has `local-judge`, `website-api`, `website-built` (4173). **All were stopped** at the end of the session.
- Hallway Tiling (Infosys SP/DSE, 29 Nov 2026) is on the site as a coding problem; samples 4->3, 5->4, 7->7; a verified Java/C++/Python table solution agrees (L=1e6 -> 799886903).

## Step 1: deploy the judge (see `JUDGE-SETUP.md`, it has every command)
- DigitalOcean Bangalore droplet, Ubuntu 22.04, 2 vCPU / 4 GB (about Rs 2,500 a month); bigger for exam days.
- Judge0 v1.13.1 in Docker; **needs cgroup v1** (Ubuntu 22.04 uses v2, so edit GRUB and reboot); `AUTHN_HEADER=X-Auth-Token`, `AUTHN_TOKEN`, redis and postgres passwords, `MAX_QUEUE_SIZE=300`.
- Caddy (or nginx) for HTTPS at `judge.ouallinone.com`, per-student rate limit using the `X-Client-IP` header the function forwards, firewall only 80/443/SSH.
- Then set `JUDGE_URL` and `JUDGE_TOKEN` in Netlify environment variables and redeploy (env changes need a new deploy).
- Verify: `GET https://ouallinone.com/api/judge` -> `{ready:true}`; run a C, a C++ and a Java solution from a live problem page (hallway tiling is a good one) and see all tests pass; test a compile error, an infinite loop (should time out) and a huge output.
- The owner has not created the server yet. They may need to do the account/billing/DNS steps themselves (credentials and payments are theirs to enter); you can prepare every command and check the result.

## Step 2: exam platform (phase 2), things still to decide with the owner
- Concurrency target: 300+ simultaneous students, so judge capacity matters (size the server up for exam days, queue limits, per-student rate limits).
- Needs: exam rooms/schedules, timer that survives refresh, autosave of answers, one attempt per student, proctoring level (tab-switch warnings?), results and ranking, admin screen to create tests, login (Firebase is already used by the site; see `firestore.rules`).
- Watch the Firestore quota: free plan is 50,000 reads/day, shared with the live app. Exam traffic can burn it fast; prefer static files for question data and batch writes.
- Earlier chat had a cost table for building it; the owner chose "site first, then exam day".

## Owner's working rules
- **Never commit, push, deploy or start builds unless the owner says so** ("commit and deploy the website" is their phrase). Say what changed and wait.
- Log every piece of work in the app repo's `progress.md`.
- Check any page change in a phone-size browser view.
- Check lint/typecheck before calling work done (`npm run build` for the website).
- Photos, secrets and tokens: never put real credentials in files or chat; keep `JUDGE_TOKEN` only in Netlify and on the server.
