import { useEffect, useState } from 'react';
import { practicePaper } from '../content/papers';
import { Masthead } from '../components/Masthead';
import { Prose } from '../components/Text';
import { update, useProgress } from '../lib/progress';

const FOUR_HOURS = 4 * 60 * 60 * 1000;

function left(startedAt: number | null, pausedLeft: number | null, now: number) {
  if (pausedLeft !== null) return pausedLeft;
  if (startedAt === null) return FOUR_HOURS;
  return Math.max(0, FOUR_HOURS - (now - startedAt));
}

function clock(ms: number) {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function Practice() {
  const { progress } = useProgress();
  const { startedAt, pausedLeft, marks } = progress.practice;
  const [now, setNow] = useState(Date.now());
  const running = startedAt !== null && pausedLeft === null;
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  const remaining = left(startedAt, pausedLeft, now);
  const total = Object.values(marks).reduce((a, b) => a + b, 0);

  const setPractice = (patch: Partial<typeof progress.practice>) => update((p) => ({ ...p, practice: { ...p.practice, ...patch } }));

  return (
    <>
      <Masthead className="masthead--split">
        <div className="page-head">
          <h1>Practice paper</h1>
          <p className="lead">{practicePaper.note}</p>
        </div>
      <section className="timer" aria-label="Exam timer">
        <p className="timer__clock figure" role="timer" aria-live="off">
          {clock(remaining)}
        </p>
        <div className="actions">
          {!running ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setPractice({ startedAt: Date.now() - (FOUR_HOURS - remaining), pausedLeft: null })}
              disabled={remaining === 0}
            >
              {startedAt === null ? 'Start 4 hours' : 'Resume'}
            </button>
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => setPractice({ pausedLeft: remaining })}>
              Pause
            </button>
          )}
          <button type="button" className="btn" onClick={() => setPractice({ startedAt: null, pausedLeft: null })} disabled={startedAt === null}>
            Reset timer
          </button>
        </div>
        <span className="meter meter--timer" aria-hidden="true">
          <i style={{ width: `${(remaining / FOUR_HOURS) * 100}%` }} />
        </span>
        <p className="caption">{remaining === 0 ? 'Time is up. Stop writing and mark your answers.' : 'The timer keeps going if you leave this page; it lives in this browser.'}</p>
      </section>
      </Masthead>
      <div className="container page">

      <ol className="paper">
        {practicePaper.questions.map((q) => (
          <li key={q.id} className="paper__q">
            <div className="paper__head">
              <h2>
                {q.number}. {q.title}
              </h2>
              <p className="figure">{q.marks} marks</p>
            </div>
            <div className="sheet sheet--paper">
              <Prose lines={q.stem} />
              {q.answers.map((a, i) => (
                <Prose key={i} lines={a.prompt} />
              ))}
            </div>
            <div className="paper__mark">
              <label>
                Your mark out of {q.marks}
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={q.marks}
                  name={`mark-${q.id}`}
                  value={marks[q.id] ?? ''}
                  onChange={(e) => {
                    const v = e.target.value === '' ? undefined : Math.max(0, Math.min(q.marks, Number(e.target.value)));
                    const next = { ...marks };
                    if (v === undefined || Number.isNaN(v)) delete next[q.id];
                    else next[q.id] = v;
                    setPractice({ marks: next });
                  }}
                />
              </label>
              <a className="btn" href={`#/q/${q.id}`}>
                Model answer
              </a>
            </div>
          </li>
        ))}
      </ol>
      <p className="total">
        Your total <span className="figure">{total}</span> of 100
      </p>
      </div>
    </>
  );
}
