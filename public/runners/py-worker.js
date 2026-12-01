/* Runs a student's Python 3 in the browser with Pyodide (loaded once, about 10 MB, then cached by
   the browser). The test input is given as stdin, so input() and sys.stdin both work. */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let ready = null;
function load() {
  if (!ready) {
    ready = (async () => {
      importScripts(`${PYODIDE}pyodide.js`);
      // eslint-disable-next-line no-undef
      const py = await loadPyodide({ indexURL: PYODIDE });
      py.runPython(`
import sys, io, traceback
def __run(src, data):
    sys.stdin = io.StringIO(data)
    out = io.StringIO()
    sys.stdout = out
    err = ''
    try:
        exec(compile(src, 'main.py', 'exec'), {'__name__': '__main__'})
    except SystemExit:
        pass
    except BaseException:
        lines = traceback.format_exc().splitlines()
        err = '\\n'.join([lines[0]] + [l for l in lines if 'main.py' in l or not l.startswith(' ')][-4:])
    finally:
        sys.stdout = sys.__stdout__
    return out.getvalue(), err
`);
      return py;
    })();
  }
  return ready;
}
self.onmessage = async (e) => {
  const { source, stdin, warm } = e.data;
  try {
    const py = await load();
    if (warm) return self.postMessage({ warm: true });
    const t0 = performance.now();
    const res = py.globals.get('__run')(source, stdin).toJs();
    self.postMessage({ stdout: res[0], error: res[1], time: (performance.now() - t0) / 1000 });
  } catch (err) {
    self.postMessage({ stdout: '', error: `Could not start Python in this browser: ${err?.message || err}`, loadFailed: true });
  }
};
