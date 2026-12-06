import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { LECTURER_EXERCISE_SETS, LIST_VS_DICT_TABLE } from '../data/exercises';
import type { StudyState } from '../types';
import { CodeBlock } from './CodeBlock';

interface ExercisesViewProps {
  setId?: string;
  state: StudyState;
  onNavigate: (hash: string) => void;
  onToggleMastered: (exerciseId: string) => void;
  onSetDraft: (exerciseId: string, text: string) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

export function ExercisesView({
  setId,
  state,
  onNavigate,
  onToggleMastered,
  onSetDraft,
  onRecordVisit,
}: ExercisesViewProps) {
  const activeSet =
    LECTURER_EXERCISE_SETS.find((s) => s.id === setId) ?? LECTURER_EXERCISE_SETS[0];

  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [solutionsOpen, setSolutionsOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    onRecordVisit(`Lecturer exercises: ${activeSet.title}`, `#exercises/${activeSet.id}`);
  }, [activeSet.id, activeSet.title, onRecordVisit]);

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
        <span>Lecturer exercises</span>
        <span aria-hidden="true">/</span>
        <span>{activeSet.shortLabel}</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">{activeSet.title}</h1>
          <p className="page-header__sub">{activeSet.sourceNote}</p>
        </div>
      </section>

      <div className="tab-strip" role="tablist" aria-label="Lecturer exercise sets">
        {LECTURER_EXERCISE_SETS.map((set) => {
          const doneCount = set.exercises.filter((ex) => state.masteredQuestions.includes(ex.id)).length;
          return (
            <button
              key={set.id}
              type="button"
              role="tab"
              aria-selected={set.id === activeSet.id}
              className={`tab-btn${set.id === activeSet.id ? ' is-active' : ''}`}
              onClick={() => onNavigate(`#exercises/${set.id}`)}
            >
              <span>{set.shortLabel}</span>
              <span className="num">
                ({doneCount}/{set.exercises.length})
              </span>
            </button>
          );
        })}
      </div>

      <div className="workspace-stack">
        {activeSet.exercises.map((ex) => {
          const mastered = state.masteredQuestions.includes(ex.id);
          const draft = state.workingDrafts[ex.id] ?? '';
          const showHint = Boolean(hintsOpen[ex.id]);
          const showSol = Boolean(solutionsOpen[ex.id]);

          return (
            <article key={ex.id} className="surface-panel section-stack">
              <div className="part-header">
                <div className="disclosure-row">
                  <span className="chip chip--accent chip--mono">{ex.number}</span>
                  <h2>{ex.title}</h2>
                </div>
                <button
                  type="button"
                  className={`btn btn--sm${mastered ? ' btn--primary' : ''}`}
                  onClick={() => onToggleMastered(ex.id)}
                >
                  {mastered ? <CheckCircle2 size={15} aria-hidden="true" /> : <Circle size={15} aria-hidden="true" />}
                  <span>{mastered ? 'Completed' : 'Mark done'}</span>
                </button>
              </div>

              <p>{ex.prompt}</p>

              {ex.starterCode ? (
                <CodeBlock label="Given code / input data" code={ex.starterCode} />
              ) : null}

              <div className="field-group">
                <label htmlFor={`ex-draft-${ex.id}`} className="field-label">
                  Your solution attempt
                </label>
                <textarea
                  id={`ex-draft-${ex.id}`}
                  className="textarea"
                  placeholder="# Write your Python code or flowchart notes..."
                  value={draft}
                  onChange={(e) => onSetDraft(ex.id, e.target.value)}
                />
                <span className="field-helper">
                  {draft ? 'Saved in this browser.' : 'Try solving before opening the verified answer.'}
                </span>
              </div>

              <div className="disclosure-row">
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => setHintsOpen((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                >
                  <Lightbulb size={15} aria-hidden="true" />
                  <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
                </button>
                <button
                  type="button"
                  className={`btn btn--sm${showSol ? '' : ' btn--primary'}`}
                  onClick={() => setSolutionsOpen((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                >
                  {showSol ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
                  <span>{showSol ? 'Hide verified answer' : 'Show verified answer'}</span>
                </button>
              </div>

              {showHint ? (
                <div className="callout-plain">
                  <p>
                    <strong>Hint:</strong> {ex.hint}
                  </p>
                </div>
              ) : null}

              {showSol ? (
                <div className="solution-panel">
                  <h3>Verified answer</h3>
                  <ul className="bullet-list">
                    {ex.explanation.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>

                  {ex.writtenPoints ? (
                    <div className="section-stack">
                      {ex.writtenPoints.map((blk, i) => (
                        <div key={i} className="section-stack">
                          <h4>{blk.heading}</h4>
                          <ul className="bullet-list">
                            {blk.points.map((pt, j) => (
                              <li key={j}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {ex.pythonCode ? (
                    <CodeBlock
                      label={`${ex.number} verified Python`}
                      code={ex.pythonCode}
                      consoleOutput={ex.consoleOutput}
                    />
                  ) : null}

                  {ex.traps.length > 0 ? (
                    <div className="callout-trap section-stack">
                      <strong>Watch out</strong>
                      <ul className="bullet-list">
                        {ex.traps.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}

        {activeSet.id === 'data-structures' ? (
          <section className="surface-well section-stack" aria-labelledby="list-dict-heading">
            <h2 id="list-dict-heading">Lecturer takeaway: When to use a List vs a Dictionary</h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>List ([])</th>
                    <th>Dictionary ({'{}'})</th>
                  </tr>
                </thead>
                <tbody>
                  {LIST_VS_DICT_TABLE.map((row) => (
                    <tr key={row.feature}>
                      <td>
                        <strong>{row.feature}</strong>
                      </td>
                      <td>{row.list}</td>
                      <td>{row.dict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
