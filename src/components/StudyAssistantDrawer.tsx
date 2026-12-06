import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { ExamQuestion } from '../types';

interface StudyAssistantDrawerProps {
  question: ExamQuestion | null;
  paperLabel: string;
  onClose: () => void;
  onOpenLab?: (labId: string) => void;
}

type AssistantTab = 'logic' | 'rubric' | 'traps' | 'checklist';

export function StudyAssistantDrawer({
  question,
  paperLabel,
  onClose,
  onOpenLab,
}: StudyAssistantDrawerProps) {
  const [tab, setTab] = useState<AssistantTab>('logic');

  useEffect(() => {
    setTab('logic');
  }, [question?.id]);

  useEffect(() => {
    if (!question) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [question, onClose]);

  if (!question) return null;

  const allTraps = question.parts.flatMap((part) =>
    part.traps.map((trap) => ({ partLabel: part.label, trap })),
  );

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Study assistant drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h2>Study assistant</h2>
            <p className="field-helper">
              {paperLabel} ({question.number}, {question.totalMarks} marks)
            </p>
          </div>
          <button type="button" className="btn btn--sm btn--ghost" onClick={onClose} aria-label="Close assistant">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="tab-strip tab-strip--wrap" role="tablist" aria-label="Assistant guidance modes">
            {(
              [
                ['logic', 'Explain logic'],
                ['rubric', 'Marking guide'],
                ['traps', 'Common traps'],
                ['checklist', 'Exam prep'],
              ] as [AssistantTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`tab-btn${tab === key ? ' is-active' : ''}`}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'logic' ? (
            <div className="section-stack">
              {question.parts.map((part) => (
                <div key={part.id} className="surface-well section-stack">
                  <h3>
                    {part.label} ({part.marks} marks)
                  </h3>
                  <p className="callout-plain">{part.hint}</p>
                  <ul className="bullet-list">
                    {part.explanation.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          {tab === 'rubric' ? (
            <div className="section-stack">
              {question.parts.map((part) => (
                <div key={part.id} className="section-stack">
                  <h3>
                    {part.label} ({part.marks} marks)
                  </h3>
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Criterion</th>
                          <th>Marks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {part.markingScheme.map((item, idx) => (
                          <tr key={idx}>
                            <td>{item.criterion}</td>
                            <td className="num">{item.marks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {tab === 'traps' ? (
            <div className="section-stack">
              {allTraps.map((entry, idx) => (
                <div key={idx} className="callout-trap">
                  <p>
                    <strong>{entry.partLabel}:</strong> {entry.trap}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {tab === 'checklist' ? (
            <div className="section-stack">
              <div className="surface-well section-stack">
                <h3>Before moving to the next question</h3>
                <ul className="bullet-list">
                  <li>Write the code from scratch in the working box before revealing the solution.</li>
                  <li>Check every variable name requested by the exam prompt (exact casing and underscores).</li>
                  <li>Confirm boundary values: inclusive upper bounds (+1 in randint) and ddof=1 for sample SD.</li>
                  <li>Run the script top to bottom in Jupyter Notebook and verify printed output matches expectations.</li>
                </ul>
              </div>
              {question.relatedLab && onOpenLab ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    onOpenLab(question.relatedLab!);
                    onClose();
                  }}
                >
                  Open Interactive Lab
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
