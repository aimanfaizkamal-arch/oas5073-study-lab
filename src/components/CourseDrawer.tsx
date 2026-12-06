import { useEffect } from 'react';
import { CheckCircle2, Circle, X } from 'lucide-react';
import { PAST_PAPERS } from '../data/pastPapers';
import { TOPIC_LESSONS } from '../data/topics';
import type { StudyState } from '../types';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (hash: string) => void;
  state: StudyState;
}

export function CourseDrawer({ open, onClose, onNavigate, state }: CourseDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const jump = (hash: string) => {
    onNavigate(hash);
    onClose();
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Course navigation drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <h2>OAS5073 navigation</h2>
          <button type="button" className="btn btn--sm btn--ghost" onClick={onClose} aria-label="Close menu">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <section className="section-stack">
            <h3>Workspaces</h3>
            <div className="section-stack">
              {[
                { label: 'Overview and coverage ledger', hash: '#overview' },
                { label: 'Past exam papers (4 semesters)', hash: '#papers' },
                { label: 'Lecturer exercises & notes (15 drills)', hash: '#exercises' },
                { label: 'Topic lessons (6 modules)', hash: '#topics' },
                { label: 'Interactive Python labs (4 tools)', hash: '#labs' },
                { label: 'Reference and exam traps', hash: '#reference' },
                { label: 'Timed 100-mark mock exam', hash: '#mock' },
              ].map((item) => (
                <button
                  key={item.hash}
                  type="button"
                  className="question-list-item"
                  onClick={() => jump(item.hash)}
                >
                  <span className="question-list-item__head">{item.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="section-stack">
            <h3>Past year papers</h3>
            <div className="section-stack">
              {PAST_PAPERS.map((paper) => {
                const masteredInPaper = paper.questions.filter((q) =>
                  state.masteredQuestions.includes(q.id),
                ).length;
                return (
                  <button
                    key={paper.id}
                    type="button"
                    className="question-list-item"
                    onClick={() => jump(`#papers/${paper.id}/${paper.questions[0].id}`)}
                  >
                    <span className="question-list-item__head">
                      <span>{paper.semester}</span>
                      <span className="chip chip--mono">
                        {masteredInPaper}/{paper.questions.length}
                      </span>
                    </span>
                    <span className="question-list-item__title">{paper.examDate}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="section-stack">
            <h3>Six course topics</h3>
            <div className="section-stack">
              {TOPIC_LESSONS.map((lesson) => {
                const done = state.completedTopics.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    className="question-list-item"
                    onClick={() => jump(`#topics/${lesson.id}`)}
                  >
                    <span className="question-list-item__head">
                      <span>
                        {lesson.order}. {lesson.shortTitle}
                      </span>
                      {done ? (
                        <CheckCircle2 size={16} aria-hidden="true" />
                      ) : (
                        <Circle size={16} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
