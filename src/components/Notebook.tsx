import { useMemo, useState } from 'react';
import type { CellOutput } from '../content/types';
import { getNotebook } from '../lib/outputs';
import { runCells, stopPython, useEngine } from '../lib/python';
import { CopyButton, Highlighted } from './Code';

const tidy = (code: string) => code.replace(/^# %% ?/, '# ');

function Output({ out }: { out: CellOutput }) {
  switch (out.type) {
    case 'stdout':
    case 'text':
      return <pre className="out out--text">{out.data}</pre>;
    case 'stderr':
      return <pre className="out out--warn">{out.data}</pre>;
    case 'error':
      return <pre className="out out--error">{out.data}</pre>;
    case 'html':
      return <div className="out out--table" dangerouslySetInnerHTML={{ __html: out.data ?? '' }} />;
    case 'image': {
      const src = out.src ?? `data:image/png;base64,${out.data}`;
      return <img className="out out--figure" src={src} alt="Chart drawn by this cell" loading="lazy" />;
    }
    default:
      return null;
  }
}

/**
 * A notebook: the answer's cells on the ink band, each followed by its output.
 * The verified output is shown until the reader runs the code in the browser.
 */
export function Notebook({ id, cells }: { id: string; cells?: [number, number] }) {
  const nb = getNotebook(id);
  const original = useMemo(() => nb.cells.map((c) => tidy(c.code)), [nb]);
  const [from, to] = cells ?? [1, nb.cells.length];
  const [drafts, setDrafts] = useState<string[] | null>(null);
  const [live, setLive] = useState<CellOutput[][] | null>(null);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState('');
  const engine = useEngine();

  const code = drafts ?? original;
  const shown = code.slice(from - 1, to);
  const outputs = live ?? nb.cells.map((c) => c.outputs);
  const hidden = from - 1;

  async function run() {
    setRunning(true);
    setRunError('');
    const result = await runCells(code.slice(0, to));
    setRunning(false);
    if (result.error) setRunError(result.error);
    else if (result.results) setLive(result.results);
  }

  let status = live ? 'Output from your run in this browser.' : 'Output verified by running this code.';
  if (running) status = engine.state === 'loading' ? 'Loading Python for the first run (about 15 MB, cached after).' : 'Running…';
  if (engine.state === 'failed') status = 'Python could not load here. The verified output is still shown.';

  return (
    <section className="notebook" aria-label="Answer code and output">
      <div className="notebook__bar">
        <button type="button" className="btn btn--primary" onClick={run} disabled={running} aria-busy={running}>
          {running ? 'Running' : live ? 'Run again' : 'Run in browser'}
        </button>
        {running ? (
          <button type="button" className="btn" onClick={() => { stopPython(); setRunning(false); }}>
            Stop
          </button>
        ) : drafts ? (
          <button type="button" className="btn" onClick={() => { setDrafts(null); setLive(null); }}>
            Reset code
          </button>
        ) : (
          <button type="button" className="btn" onClick={() => setDrafts(original)}>
            Edit code
          </button>
        )}
        <CopyButton text={shown.join('\n\n')} label="Copy code" onDark />
        <p className="notebook__status" role="status">
          {status}
        </p>
      </div>
      {hidden > 0 ? <p className="notebook__note">Cells 1 to {hidden} set up the data and run first; they are shown with the earlier part.</p> : null}
      {runError ? <p className="notebook__error" role="alert">{runError}</p> : null}
      <ol className="cells" start={from} style={{ counterReset: `cell ${from - 1}` }}>
        {shown.map((src, i) => {
          const index = hidden + i;
          return (
            <li className="cell" key={index}>
              {drafts ? (
                <textarea
                  className="code code--edit"
                  aria-label={`Cell ${index + 1} code`}
                  spellCheck={false}
                  rows={Math.max(3, src.split('\n').length)}
                  value={src}
                  onChange={(e) => {
                    const next = [...(drafts ?? original)];
                    next[index] = e.target.value;
                    setDrafts(next);
                  }}
                />
              ) : (
                <pre className="code">
                  <code>
                    <Highlighted code={src} />
                  </code>
                </pre>
              )}
              {(outputs[index] ?? []).length ? (
                <div className="cell__out">
                  {outputs[index].map((o, j) => (
                    <Output key={j} out={o} />
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
