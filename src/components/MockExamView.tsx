import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw } from 'lucide-react';
import { MOCK_EXAM_QUESTIONS } from '../data/reference';
import type { StudyState } from '../types';
import { CodeBlock } from './CodeBlock';

interface MockExamViewProps {
  state: StudyState;
  onNavigate: (hash: string) => void;
  onSetWorking: (qId: string, text: string) => void;
  onSetMark: (qId: string, marks: number) => void;
  onSetSubmitted: (submitted: boolean) => void;
  onSetRemainingSeconds: (seconds: number) => void;
  onResetMock: (durationSeconds: number) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

function formatClock(totalSeconds: number) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

export function MockExamView({
  state,
  onNavigate,
  onSetWorking,
  onSetMark,
  onSetSubmitted,
  onSetRemainingSeconds,
  onResetMock,
  onRecordVisit,
}: MockExamViewProps) {
  const [running, setRunning] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  useEffect(() => {
    onRecordVisit('Timed 100-mark Mock Exam', '#mock');
  }, [onRecordVisit]);

  useEffect(() => {
    if (!running || state.mockSubmitted || state.mockRemainingSeconds <= 0) return;
    const id = window.setInterval(() => {
      onSetRemainingSeconds(state.mockRemainingSeconds - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, state.mockSubmitted, state.mockRemainingSeconds, onSetRemainingSeconds]);

  const totalScore = MOCK_EXAM_QUESTIONS.reduce(
    (sum, q) => sum + (Number(state.mockMarks[q.id]) || 0),
    0,
  );

  return (
    <div className="workspace-stack">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#overview');
          }}
        >
          Overview
        </a>
        <span aria-hidden="true">/</span>
        <span>Timed mock exam</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">OAS5073 Full Timed Mock Exam (100 Marks)</h1>
          <p className="page-header__sub">
            Four original 25-mark questions combining the exact skill patterns from May 2024 through May
            2026. Timer and working code save automatically in this browser.
          </p>
        </div>

        <div className="page-header__actions">
          <span className="chip chip--mono" role="status" aria-live="polite">
            Time left: {formatClock(state.mockRemainingSeconds)}
          </span>
          {!state.mockSubmitted ? (
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              <span>{running ? 'Pause timer' : 'Start timer'}</span>
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => {
              setRunning(false);
              setConfirmSubmit(false);
              onResetMock(60 * 60);
            }}
          >
            60m drill
          </button>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => {
              setRunning(false);
              setConfirmSubmit(false);
              onResetMock(4 * 60 * 60);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset 4h exam</span>
          </button>
        </div>
      </section>

      {state.mockSubmitted ? (
        <section className="surface-well section-stack" aria-live="polite">
          <div className="part-header">
            <div>
              <h2>Self-marking mode active</h2>
              <p className="field-helper">
                Compare each answer against the verified model code and enter your marks per question below.
              </p>
            </div>
            <span className="stat-cell__value">{totalScore} / 100</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${Math.min(100, totalScore)}%` }} />
          </div>
        </section>
      ) : null}

      <div className="workspace-stack">
        {MOCK_EXAM_QUESTIONS.map((q) => {
          const working = state.mockWorking[q.id] ?? '';
          const markVal = state.mockMarks[q.id] ?? 0;

          return (
            <article key={q.id} className="surface-panel section-stack">
              <div className="part-header">
                <div className="disclosure-row">
                  <span className="chip chip--accent chip--mono">{q.number}</span>
                  <h2>{q.title}</h2>
                </div>
                <span className="chip chip--mono">{q.marks} marks</span>
              </div>

              <p>{q.prompt}</p>

              {q.starterData ? <CodeBlock label="Given input dataset" code={q.starterData} /> : null}

              <ul className="bullet-list">
                {q.tasks.map((task, idx) => (
                  <li key={idx}>{task}</li>
                ))}
              </ul>

              <div className="field-group">
                <label htmlFor={`mock-${q.id}`} className="field-label">
                  Your Python solution for {q.number}
                </label>
                <textarea
                  id={`mock-${q.id}`}
                  className="textarea"
                  placeholder={`# ${q.number} Python code...`}
                  value={working}
                  disabled={state.mockSubmitted}
                  onChange={(e) => onSetWorking(q.id, e.target.value)}
                />
                <span className="field-helper">
                  {state.mockSubmitted ? 'Submitted for self-marking.' : 'Saved automatically in this browser.'}
                </span>
              </div>

              {state.mockSubmitted ? (
                <div className="solution-panel">
                  <h3>Model answer and self-marking rubric</h3>
                  <CodeBlock
                    label={`${q.number} verified model code`}
                    code={q.modelCode}
                    consoleOutput={q.modelOutput}
                  />
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Criterion</th>
                          <th>Max marks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {q.rubric.map((r, idx) => (
                          <tr key={idx}>
                            <td>{r.criterion}</td>
                            <td className="num">{r.marks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="disclosure-row">
                    <label htmlFor={`score-${q.id}`} className="field-label">
                      Your marks for {q.number} (out of {q.marks}):
                    </label>
                    <input
                      id={`score-${q.id}`}
                      type="number"
                      min={0}
                      max={q.marks}
                      className="input"
                      value={markVal}
                      onChange={(e) => {
                        const val = Math.min(q.marks, Math.max(0, Number(e.target.value) || 0));
                        onSetMark(q.id, val);
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      {!state.mockSubmitted ? (
        <section className="surface-well section-stack">
          {!confirmSubmit ? (
            <div className="part-header">
              <div>
                <h2>Finished writing your solutions?</h2>
                <p className="field-helper">
                  Submitting locks your working boxes and opens the full verified marking guide.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setConfirmSubmit(true)}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Submit and self-mark</span>
              </button>
            </div>
          ) : (
            <div className="part-header">
              <p>
                <strong>Confirm submission:</strong> Lock your answers and open the 100-mark rubric?
              </p>
              <div className="disclosure-row">
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => setConfirmSubmit(false)}
                >
                  Keep editing
                </button>
                <button
                  type="button"
                  className="btn btn--sm btn--primary"
                  onClick={() => {
                    setRunning(false);
                    setConfirmSubmit(false);
                    onSetSubmitted(true);
                  }}
                >
                  Confirm submit
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
