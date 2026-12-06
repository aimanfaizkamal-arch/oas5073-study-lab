import { useEffect } from 'react';
import { CheckCircle2, Circle, FileCode2, FlaskConical } from 'lucide-react';
import { PAST_PAPERS } from '../data/pastPapers';
import { TOPIC_LESSONS } from '../data/topics';
import type { StudyState, TopicLesson } from '../types';
import { CodeBlock } from './CodeBlock';

interface TopicsViewProps {
  topicId?: string;
  state: StudyState;
  onNavigate: (hash: string) => void;
  onToggleCompleted: (topicId: string) => void;
  onSetCheckAnswer: (checkId: string, idx: number) => void;
  onSetNote: (topicId: string, text: string) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

export function TopicsView({
  topicId,
  state,
  onNavigate,
  onToggleCompleted,
  onSetCheckAnswer,
  onSetNote,
  onRecordVisit,
}: TopicsViewProps) {
  const activeLesson: TopicLesson =
    TOPIC_LESSONS.find((t) => t.id === topicId) ?? TOPIC_LESSONS[0];

  useEffect(() => {
    onRecordVisit(`Topic ${activeLesson.order}: ${activeLesson.shortTitle}`, `#topics/${activeLesson.id}`);
  }, [activeLesson.id, activeLesson.order, activeLesson.shortTitle, onRecordVisit]);

  const isCompleted = state.completedTopics.includes(activeLesson.id);
  const linkedPaperQuestions = PAST_PAPERS.flatMap((paper) =>
    paper.questions
      .filter((q) => q.topics.includes(activeLesson.id))
      .map((q) => ({ paper, question: q })),
  );

  const note = state.topicNotes[activeLesson.id] ?? '';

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
        <span>Topics</span>
        <span aria-hidden="true">/</span>
        <span>Topic {activeLesson.order}</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">
            Topic {activeLesson.order}: {activeLesson.title}
          </h1>
          <p className="page-header__sub">{activeLesson.summary}</p>
        </div>
        <div className="page-header__actions">
          {activeLesson.relatedLab ? (
            <button
              type="button"
              className="btn"
              onClick={() => onNavigate(`#labs/${activeLesson.relatedLab}`)}
            >
              <FlaskConical size={16} aria-hidden="true" />
              <span>Try interactive lab</span>
            </button>
          ) : null}
          <button
            type="button"
            className={`btn${isCompleted ? ' btn--primary' : ''}`}
            onClick={() => onToggleCompleted(activeLesson.id)}
          >
            {isCompleted ? <CheckCircle2 size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
            <span>{isCompleted ? 'Completed' : 'Mark topic complete'}</span>
          </button>
        </div>
      </section>

      <div className="tab-strip" role="tablist" aria-label="Select syllabus topic">
        {TOPIC_LESSONS.map((t) => {
          const done = state.completedTopics.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === activeLesson.id}
              className={`tab-btn${t.id === activeLesson.id ? ' is-active' : ''}`}
              onClick={() => onNavigate(`#topics/${t.id}`)}
            >
              <span>
                {t.order}. {t.shortTitle}
              </span>
              {done ? <CheckCircle2 size={14} aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>

      <article className="surface-panel workspace-stack">
        {/* Level 1: The idea in plain words */}
        <section className="section-stack">
          <h2>The idea in plain words</h2>
          <div className="callout-plain">
            <p>{activeLesson.plainWords}</p>
          </div>
        </section>

        {/* Key syntax table */}
        <section className="part-block">
          <h2>Core syntax and concepts</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Concept</th>
                  <th>Python syntax</th>
                  <th>When to use it</th>
                </tr>
              </thead>
              <tbody>
                {activeLesson.keyConcepts.map((item) => (
                  <tr key={item.term}>
                    <td>
                      <strong>{item.term}</strong>
                    </td>
                    <td>
                      <span className="chip chip--mono">{item.syntax}</span>
                    </td>
                    <td>{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Worked example */}
        <section className="part-block">
          <h2>Worked example</h2>
          <CodeBlock
            label={activeLesson.workedExampleTitle}
            code={activeLesson.workedExampleCode}
            consoleOutput={activeLesson.workedExampleOutput}
          />
        </section>

        {/* Common mistakes */}
        <section className="part-block">
          <h2>Common exam mistakes</h2>
          <div className="section-stack">
            {activeLesson.comparisons.map((cmp) => (
              <div key={cmp.title} className="section-stack">
                <h3>{cmp.title}</h3>
                <div className="grid-2">
                  <div className="callout-trap section-stack">
                    <strong>Avoid</strong>
                    <CodeBlock label="Incorrect pattern" code={cmp.wrongCode} />
                    <p>{cmp.wrongNote}</p>
                  </div>
                  <div className="surface-well section-stack">
                    <strong>Correct exam pattern</strong>
                    <CodeBlock label="Verified pattern" code={cmp.rightCode} />
                    <p>{cmp.rightNote}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Auto-graded self-check */}
        <section className="part-block">
          <h2>Check yourself</h2>
          <div className="section-stack">
            {activeLesson.checks.map((chk, idx) => {
              const selected = state.checkAnswers[chk.id];
              const answered = typeof selected === 'number';
              return (
                <div key={chk.id} className="surface-well section-stack">
                  <h3>
                    Check {idx + 1}: {chk.question}
                  </h3>
                  <div className="section-stack">
                    {chk.options.map((opt, optIdx) => {
                      let cls = 'quiz-option';
                      if (answered) {
                        if (optIdx === chk.correctIndex) cls += ' is-correct';
                        else if (optIdx === selected) cls += ' is-wrong';
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          className={cls}
                          onClick={() => onSetCheckAnswer(chk.id, optIdx)}
                        >
                          <span className="chip chip--mono">{String.fromCharCode(65 + optIdx)}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered ? (
                    <p className={selected === chk.correctIndex ? 'callout-plain' : 'callout-trap'}>
                      <strong>{selected === chk.correctIndex ? 'Correct: ' : 'Review: '}</strong>
                      {chk.explanation}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Linked Past Paper Questions */}
        <section className="part-block">
          <h2>Past exam questions testing this topic</h2>
          <div className="disclosure-row">
            {linkedPaperQuestions.map(({ paper, question }) => {
              const mastered = state.masteredQuestions.includes(question.id);
              const hash = `#papers/${paper.id}/${question.id}`;
              return (
                <a
                  key={question.id}
                  href={hash}
                  className={`btn btn--sm${mastered ? ' btn--primary' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(hash);
                  }}
                >
                  <FileCode2 size={15} aria-hidden="true" />
                  <span>
                    {paper.shortLabel} {question.number} ({question.totalMarks} marks)
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Personal Notes */}
        <section className="part-block">
          <div className="field-group">
            <label htmlFor={`topic-note-${activeLesson.id}`} className="field-label">
              Your personal study notes for Topic {activeLesson.order}
            </label>
            <textarea
              id={`topic-note-${activeLesson.id}`}
              className="textarea textarea--prose"
              placeholder="Write summaries, shortcuts, or reminders for exam day..."
              value={note}
              onChange={(e) => onSetNote(activeLesson.id, e.target.value)}
            />
            <span className="field-helper">Saved automatically in this browser.</span>
          </div>
        </section>
      </article>
    </div>
  );
}
