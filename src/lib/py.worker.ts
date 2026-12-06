// Runs Python in the browser with Pyodide, off the main thread.

const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';

type Inbound = { type: 'init'; runner: string } | { type: 'run'; id: number; cells: string[] };

let ready: Promise<any> | null = null;
const ctx = self as unknown as { postMessage(message: unknown): void; onmessage: ((event: MessageEvent<Inbound>) => void) | null };

async function boot(runner: string) {
  const mod = await import(/* @vite-ignore */ `${PYODIDE}pyodide.mjs`);
  const py = await mod.loadPyodide({ indexURL: PYODIDE });
  await py.loadPackage(['numpy', 'pandas', 'matplotlib', 'jinja2']);
  py.FS.writeFile('/home/pyodide/runner.py', runner);
  py.runPython('import sys; sys.path.insert(0, "/home/pyodide"); import runner');
  return py;
}

ctx.onmessage = async (event: MessageEvent<Inbound>) => {
  const msg = event.data;
  if (msg.type === 'init') {
    ready = boot(msg.runner);
    try {
      await ready;
      ctx.postMessage({ type: 'ready' });
    } catch (err) {
      ctx.postMessage({ type: 'failed', error: String(err) });
    }
    return;
  }
  if (msg.type === 'run') {
    try {
      const py = await ready;
      py.globals.set('_cells', py.toPy(msg.cells));
      const json = py.runPython('runner.run_cells_json(_cells)');
      ctx.postMessage({ type: 'result', id: msg.id, results: JSON.parse(json) });
    } catch (err) {
      ctx.postMessage({ type: 'result', id: msg.id, error: String(err) });
    }
  }
};
