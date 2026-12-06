import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Circle, Eye, EyeOff, FlaskConical, HelpCircle, Lightbulb } from 'lucide-react';
import { PAST_PAPERS } from '../data/pastPapers';
import { TOPIC_LESSONS } from '../data/topics';
import type { ExamPaper, ExamQuestion, StudyState, TopicId } from '../types';
import { CodeBlock } from './CodeBlock';
import { StudyAssistantDrawer } from './StudyAssistantDrawer';

interface PastPapersViewProps {
  paperId?: string;
  questionId?: string;
  state: StudyState;
  onNavigate: (hash: string) => void;
  onToggleMastered: (questionId: string) => void;
  onSetDraft: (partId: string, text: string) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

export function PastPapersView({
  paperId,
  questionId,
  state,
  onNavigate,
  onToggleMastered,
  onSetDraft,
  onRecordVisit,
}: PastPapersViewProps) {
  const activePaper: ExamPaper =
    PAST_PAPERS.find((p) => p.id === paperId) ?? PAST_PAPERS[0];

  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [assistantOpen, setAssistantOpen] = useState(false);

  const visibleQuestions =
    topicFilter === 'all'
      ? activePaper.questions
      : activePaper.questions.filter((q) => q.topics.includes(topicFilter));

  const activeQuestion: ExamQuestion =
    visibleQuestions.find((q) => q.id === questionId) ??
    activePaper.questions.find((q) => q.id === questionId) ??
    visibleQuestions[0] ??
    activePaper.questions[0];

  useEffect(() => {
    onRecordVisit(
      `${activePaper.shortLabel} ${activeQuestion.number}: ${activeQuestion.title}`,
      `#papers/${activePaper.id}/${activeQuestion.id}`,
    );
  }, [activePaper.id, activePaper.shortLabel, activeQuestion.id, activeQuestion.number, activeQuestion.title, onRecordVisit]);

  const toggleHint = (id: string) =>
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleSolution = (id: string) =>
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  const isMastered = state.masteredQuestions.includes(activeQuestion.id);

  const currentIdx = activePaper.questions.findIndex((q) => q.id === activeQuestion.id);
  const prevQuestion = currentIdx > 0 ? activePaper.questions[currentIdx - 1] : null;
  const nextQuestion =
    currentIdx < activePaper.questions.length - 1 ? activePaper.questions[currentIdx + 1] : null;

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
        <span>Past papers</span>
        <span aria-hidden="true">/</span>
        <span>{activePaper.shortLabel}</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">{activePaper.semester}</h1>
          <p className="page-header__sub">
            {activePaper.examDate}, {activePaper.duration}. {activePaper.submissionNote}
          </p>
        </div>
        <div className="page-header__actions">
          <button
            type="button"
            className="btn"
            onClick={() => setAssistantOpen(true)}
          >
            <HelpCircle size={16} aria-hidden="true" />
            <span>Study assistant</span>
          </button>
          <button
            type="button"
            className={`btn${isMastered ? ' btn--primary' : ''}`}
            onClick={() => onToggleMastered(activeQuestion.id)}
          >
            {isMastered ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <Circle size={16} aria-hidden="true" />
            )}
            <span>{isMastered ? 'Mastered' : 'Mark mastered'}</span>
          </button>
        </div>
      </section>

      {/* Semester selector + topic filter */}
      <div className="section-stack">
        <div className="tab-strip" role="tablist" aria-label="Select exam semester">
          {PAST_PAPERS.map((paper) => {
            const countMastered = paper.questions.filter((q) =>
              state.masteredQuestions.includes(q.id),
            ).length;
            return (
              <button
                key={paper.id}
                type="button"
                role="tab"
                aria-selected={paper.id === activePaper.id}
                className={`tab-btn${paper.id === activePaper.id ? ' is-active' : ''}`}
                onClick={() => {
                  setTopicFilter('all');
                  onNavigate(`#papers/${paper.id}/${paper.questions[0].id}`);
                }}
              >
                <span>{paper.shortLabel}</span>
                <span className="num">
                  ({countMastered}/{paper.questions.length})
                </span>
              </button>
            );
          })}
        </div>

        <div className="disclosure-row">
          <label htmlFor="paper-topic-filter" className="field-label">
            Filter questions by topic:
          </label>
          <select
            id="paper-topic-filter"
            className="select"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value as TopicId | 'all')}
          >
            <option value="all">All topics in {activePaper.shortLabel}</option>
            {TOPIC_LESSONS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.order}. {t.shortTitle}
              </option>
            ))}
          </select>
          {topicFilter !== 'all' && visibleQuestions.length === 0 ? (
            <span className="field-helper">
              This topic was not tested in {activePaper.shortLabel}. Select another semester or reset filter.
            </span>
          ) : null}
        </div>
      </div>

      <div className="split-workspace">
        <aside className="sticky-sidebar" aria-label="Paper questions">
          <div className="surface-well section-stack">
            <h2>Questions ({activePaper.totalMarks} marks)</h2>
            {visibleQuestions.length === 0 ? (
              <div className="section-stack">
                <p className="field-helper">No matching question in this semester.</p>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => setTopicFilter('all')}
                >
                  Show all 4 questions
                </button>
              </div>
            ) : (
              visibleQuestions.map((q) => {
                const done = state.masteredQuestions.includes(q.id);
                const selected = q.id === activeQuestion.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`question-list-item${selected ? ' is-active' : ''}`}
                    onClick={() => onNavigate(`#papers/${activePaper.id}/${q.id}`)}
                  >
                    <span className="question-list-item__head">
                      <span>
                        {q.number} ({q.totalMarks} marks)
                      </span>
                      {done ? <CheckCircle2 size={15} aria-hidden="true" /> : null}
                    </span>
                    <span className="question-list-item__title">{q.title}</span>
                  </button>
                );
              })
            )}
          </div>

          {activeQuestion.relatedLab ? (
            <div className="surface-panel section-stack">
              <h3>Practice interactively</h3>
              <p className="field-helper">
                Run this exact exam pattern live in the browser sandbox with editable inputs.
              </p>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => onNavigate(`#labs/${activeQuestion.relatedLab}`)}
              >
                <FlaskConical size={15} aria-hidden="true" />
                <span>Open matching lab</span>
              </button>
            </div>
          ) : null}
        </aside>

        <article className="surface-panel workspace-stack">
          <header className="section-stack">
            <div className="part-header">
              <div className="disclosure-row">
                <span className="chip chip--accent chip--mono">{activeQuestion.number}</span>
                <span className="chip chip--mono">{activeQuestion.totalMarks} marks</span>
                {activeQuestion.topics.map((tid) => {
                  const topic = TOPIC_LESSONS.find((t) => t.id === tid);
                  return topic ? (
                    <a
                      key={tid}
                      href={`#topics/${tid}`}
                      className="chip"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#topics/${tid}`);
                      }}
                    >
                      <BookOpen size={12} aria-hidden="true" />
                      <span>{topic.shortTitle}</span>
                    </a>
                  ) : null;
                })}
              </div>
            </div>

            <h2>{activeQuestion.title}</h2>
            <p>{activeQuestion.stem}</p>

            {activeQuestion.stemBullets ? (
              <ul className="bullet-list">
                {activeQuestion.stemBullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : null}

            {activeQuestion.figureCode ? (
              <CodeBlock
                label={activeQuestion.figureTitle ?? 'Exam dataset snippet'}
                code={activeQuestion.figureCode}
              />
            ) : null}
          </header>

          {activeQuestion.parts.map((part) => {
            const hintVisible = Boolean(revealedHints[part.id]);
            const solutionVisible = Boolean(revealedSolutions[part.id]);
            const draft = state.workingDrafts[part.id] ?? '';

            return (
              <section key={part.id} className="part-block" aria-labelledby={`part-${part.id}`}>
                <div className="part-header">
                  <h3 id={`part-${part.id}`}>{part.label}</h3>
                  <span className="chip chip--mono">{part.marks} marks</span>
                </div>

                <p>{part.prompt}</p>

                {part.bulletPoints ? (
                  <ul className="bullet-list">
                    {part.bulletPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                ) : null}

                {part.figureCode ? (
                  <CodeBlock
                    label={part.figureTitle ?? 'Expected output / figure'}
                    code={part.figureCode}
                  />
                ) : null}

                {/* Active Recall Working Box */}
                <div className="field-group">
                  <label htmlFor={`draft-${part.id}`} className="field-label">
                    Your Python attempt or notes (try before revealing the model answer)
                  </label>
                  <textarea
                    id={`draft-${part.id}`}
                    className="textarea"
                    placeholder="# Draft your Python code or key steps here..."
                    value={draft}
                    onChange={(e) => onSetDraft(part.id, e.target.value)}
                  />
                  <span className="field-helper">
                    {draft.length > 0 ? 'Saved automatically in this browser.' : 'Drafts persist locally across reloads.'}
                  </span>
                </div>

                <div className="disclosure-row">
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => toggleHint(part.id)}
                  >
                    <Lightbulb size={15} aria-hidden="true" />
                    <span>{hintVisible ? 'Hide hint' : 'Show hint'}</span>
                  </button>
                  <button
                    type="button"
                    className={`btn btn--sm${solutionVisible ? '' : ' btn--primary'}`}
                    onClick={() => toggleSolution(part.id)}
                  >
                    {solutionVisible ? (
                      <EyeOff size={15} aria-hidden="true" />
                    ) : (
                      <Eye size={15} aria-hidden="true" />
                    )}
                    <span>{solutionVisible ? 'Hide verified answer' : 'Show verified answer'}</span>
                  </button>
                  {part.labLink ? (
                    <button
                      type="button"
                      className="btn btn--sm btn--ghost"
                      onClick={() => onNavigate(`#labs/${part.labLink}`)}
                    >
                      <FlaskConical size={15} aria-hidden="true" />
                      <span>Test in lab</span>
                    </button>
                  ) : null}
                </div>

                {hintVisible ? (
                  <div className="callout-plain">
                    <p>
                      <strong>Hint:</strong> {part.hint}
                    </p>
                  </div>
                ) : null}

                {solutionVisible ? (
                  <div className="solution-panel">
                    <h3>Verified model answer</h3>

                    {part.explanation.length > 0 ? (
                      <ul className="bullet-list">
                        {part.explanation.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    ) : null}

                    {part.writtenAnswer ? (
                      <div className="section-stack">
                        {part.writtenAnswer.map((block, idx) => (
                          <div key={idx} className="section-stack">
                            <h4>{block.heading}</h4>
                            <ul className="bullet-list">
                              {block.points.map((pt, j) => (
                                <li key={j}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {part.pythonCode ? (
                      <CodeBlock
                        label={`${activePaper.shortLabel} ${part.label} verified solution`}
                        code={part.pythonCode}
                        consoleOutput={part.consoleOutput}
                      />
                    ) : null}

                    {part.traps.length > 0 ? (
                      <div className="callout-trap section-stack">
                        <strong>Exam traps to avoid</strong>
                        <ul className="bullet-list">
                          {part.traps.map((trap, idx) => (
                            <li key={idx}>{trap}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="section-stack">
                      <h4>Marking scheme breakdown ({part.marks} marks)</h4>
                      <div className="table-wrap">
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>Rubric criterion</th>
                              <th>Marks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {part.markingScheme.map((m, idx) => (
                              <tr key={idx}>
                                <td>{m.criterion}</td>
                                <td className="num">{m.marks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : null}
              </section>
            );
          })}

          <footer className="part-block">
            <div className="part-header">
              <div>
                {prevQuestion ? (
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onNavigate(`#papers/${activePaper.id}/${prevQuestion.id}`)}
                  >
                    Previous: {prevQuestion.number}
                  </button>
                ) : null}
              </div>
              <div>
                {nextQuestion ? (
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onNavigate(`#papers/${activePaper.id}/${nextQuestion.id}`)}
                  >
                    Next: {nextQuestion.number}
                  </button>
                ) : null}
              </div>
            </div>
          </footer>
        </article>
      </div>

      <StudyAssistantDrawer
        question={assistantOpen ? activeQuestion : null}
        paperLabel={activePaper.shortLabel}
        onClose={() => setAssistantOpen(false)}
        onOpenLab={(labId) => onNavigate(`#labs/${labId}`)}
      />
    </div>
  );
}
