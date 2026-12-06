import { CheckCircle2, FileCode2, FlaskConical, ListChecks } from 'lucide-react';
import { PAST_PAPERS } from '../data/pastPapers';
import { TOPIC_LESSONS } from '../data/topics';
import { LECTURER_EXERCISE_SETS } from '../data/exercises';
import type { StudyState, TopicId } from '../types';

interface OverviewViewProps {
  state: StudyState;
  onNavigate: (hash: string) => void;
}

export function OverviewView({ state, onNavigate }: OverviewViewProps) {
  const totalQuestions = PAST_PAPERS.reduce((acc, p) => acc + p.questions.length, 0);
  const masteredQuestionsCount = PAST_PAPERS.flatMap((p) => p.questions).filter((q) =>
    state.masteredQuestions.includes(q.id),
  ).length;

  const totalExercises = LECTURER_EXERCISE_SETS.reduce((acc, s) => acc + s.exercises.length, 0);
  const masteredExercisesCount = LECTURER_EXERCISE_SETS.flatMap((s) => s.exercises).filter((ex) =>
    state.masteredQuestions.includes(ex.id),
  ).length;

  const totalChecks = TOPIC_LESSONS.reduce((acc, t) => acc + t.checks.length, 0);
  const correctChecks = TOPIC_LESSONS.flatMap((t) => t.checks).filter(
    (c) => state.checkAnswers[c.id] === c.correctIndex,
  ).length;

  const primaryHref = state.lastVisited?.hash ?? '#papers/may-2026/may-2026-q1';
  const primaryLabel = state.lastVisited ? 'Continue where you left off' : 'Start May 2026 paper';

  const getQuestionsForCell = (paperId: string, topicId: TopicId) => {
    const paper = PAST_PAPERS.find((p) => p.id === paperId);
    if (!paper) return [];
    return paper.questions.filter((q) => q.topics.includes(topicId));
  };

  return (
    <div className="workspace-stack">
      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">OAS5073 Data Analytical Programming</h1>
          <p className="page-header__sub">
            Study all four Universiti Teknologi PETRONAS past final examinations, lecturer exercises, and
            Fabio Nelli NumPy/Pandas chapters with verified Python 3.11 solutions and live sandboxes.
          </p>
          {state.lastVisited ? (
            <p className="field-helper">Last opened: {state.lastVisited.label}</p>
          ) : (
            <p className="field-helper">
              Covers May 2024, January 2025, September 2025, and May 2026 papers (400 total marks). Progress
              saves automatically in this browser.
            </p>
          )}
        </div>
        <div className="page-header__actions">
          <a
            href={primaryHref}
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate(primaryHref);
            }}
          >
            <FileCode2 size={16} aria-hidden="true" />
            <span>{primaryLabel}</span>
          </a>
          <a
            href="#labs"
            className="btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#labs');
            }}
          >
            <FlaskConical size={16} aria-hidden="true" />
            <span>Open interactive labs</span>
          </a>
        </div>
      </section>

      <section aria-label="Study progress summary" className="stat-strip">
        <div className="stat-cell">
          <span className="stat-cell__label">Past paper questions</span>
          <span className="stat-cell__value">
            {masteredQuestionsCount} / {totalQuestions}
          </span>
          <span className="stat-cell__meta">4 UTP exams, 400 marks total</span>
        </div>
        <div className="stat-cell">
          <span className="stat-cell__label">Lecturer exercises</span>
          <span className="stat-cell__value">
            {masteredExercisesCount} / {totalExercises}
          </span>
          <span className="stat-cell__meta">Data structures, control flow, Nelli</span>
        </div>
        <div className="stat-cell">
          <span className="stat-cell__label">Topic modules</span>
          <span className="stat-cell__value">
            {state.completedTopics.length} / {TOPIC_LESSONS.length}
          </span>
          <span className="stat-cell__meta">Concept notes and pitfalls</span>
        </div>
        <div className="stat-cell">
          <span className="stat-cell__label">Self-check drills</span>
          <span className="stat-cell__value">
            {correctChecks} / {totalChecks}
          </span>
          <span className="stat-cell__meta">Auto-graded exam checks</span>
        </div>
      </section>

      {/* Signature Workbench Object: 4-Paper x 6-Topic Coverage Ledger */}
      <section className="section-stack" aria-labelledby="ledger-heading">
        <div className="part-header">
          <div>
            <h2 id="ledger-heading">Exam paper and topic coverage ledger</h2>
            <p className="field-helper">
              Select any question cell to open the full exam prompt, active-recall editor, verified Python
              code, and marking rubric.
            </p>
          </div>
          <a
            href="#papers"
            className="btn btn--sm"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#papers');
            }}
          >
            Browse all papers
          </a>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Course topic</th>
                {PAST_PAPERS.map((paper) => (
                  <th key={paper.id}>{paper.shortLabel}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOPIC_LESSONS.map((topic) => (
                <tr key={topic.id}>
                  <td>
                    <a
                      href={`#topics/${topic.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#topics/${topic.id}`);
                      }}
                    >
                      <strong>
                        {topic.order}. {topic.shortTitle}
                      </strong>
                    </a>
                  </td>
                  {PAST_PAPERS.map((paper) => {
                    const matches = getQuestionsForCell(paper.id, topic.id);
                    return (
                      <td key={paper.id}>
                        {matches.length === 0 ? (
                          <span className="matrix-empty">Not tested</span>
                        ) : (
                          <div className="disclosure-row">
                            {matches.map((q) => {
                              const mastered = state.masteredQuestions.includes(q.id);
                              const hash = `#papers/${paper.id}/${q.id}`;
                              return (
                                <a
                                  key={q.id}
                                  href={hash}
                                  className={`matrix-link${mastered ? ' is-mastered' : ''}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate(hash);
                                  }}
                                >
                                  {mastered ? <CheckCircle2 size={13} aria-hidden="true" /> : null}
                                  <span>
                                    {q.number} ({q.totalMarks}m)
                                  </span>
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lecturer Exercises & Notes Band */}
      <section className="surface-well section-stack" aria-labelledby="exercises-band-heading">
        <div className="part-header">
          <div>
            <h2 id="exercises-band-heading">Lecturer notes and exercise sheets</h2>
            <p className="field-helper">
              Complete worked solutions for every exercise shared by your lecturer alongside Fabio Nelli
              Chapters 3 and 4 textbook drills.
            </p>
          </div>
          <a
            href="#exercises"
            className="btn btn--sm"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#exercises');
            }}
          >
            <ListChecks size={15} aria-hidden="true" />
            <span>Open all exercises</span>
          </a>
        </div>
        <div className="grid-3">
          {LECTURER_EXERCISE_SETS.map((set) => {
            const doneCount = set.exercises.filter((ex) => state.masteredQuestions.includes(ex.id)).length;
            const hash = `#exercises/${set.id}`;
            return (
              <a
                key={set.id}
                href={hash}
                className="topic-card"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(hash);
                }}
              >
                <div className="section-stack">
                  <h3>{set.title}</h3>
                  <p className="topic-card__desc">{set.description}</p>
                </div>
                <div className="topic-card__foot">
                  <span>{set.shortLabel}</span>
                  <span className="chip chip--mono">
                    {doneCount}/{set.exercises.length} done
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Six Core Topics */}
      <section className="section-stack" aria-labelledby="topics-grid-heading">
        <div className="part-header">
          <div>
            <h2 id="topics-grid-heading">Six core syllabus modules</h2>
            <p className="field-helper">
              Each module pairs plain-language intuition, wrong-vs-right exam traps, self-check questions,
              and linked past-paper problems.
            </p>
          </div>
        </div>
        <div className="grid-3">
          {TOPIC_LESSONS.map((lesson) => {
            const done = state.completedTopics.includes(lesson.id);
            const rightInTopic = lesson.checks.filter(
              (c) => state.checkAnswers[c.id] === c.correctIndex,
            ).length;
            const hash = `#topics/${lesson.id}`;
            return (
              <a
                key={lesson.id}
                href={hash}
                className="topic-card"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(hash);
                }}
              >
                <div className="section-stack">
                  <h3>
                    {lesson.order}. {lesson.title}
                  </h3>
                  <p className="topic-card__desc">{lesson.summary}</p>
                </div>
                <div className="topic-card__foot">
                  <span>{lesson.keyConcepts.length} key patterns</span>
                  {done ? (
                    <span className="chip chip--accent">Completed</span>
                  ) : (
                    <span className="chip chip--mono">
                      {rightInTopic}/{lesson.checks.length} checks
                    </span>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
