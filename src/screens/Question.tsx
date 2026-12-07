import { useEffect } from 'react';
import { allPapers, findQuestion } from '../content/papers';
import { findTopic } from '../content/topics';
import type { Answer } from '../content/types';
import { Listing } from '../components/Code';
import { Notebook } from '../components/Notebook';
import { Masthead } from '../components/Masthead';
import { Inline, Prose } from '../components/Text';
import { useProgress } from '../lib/progress';
import { NotFound } from './Papers';

function AnswerPart({ a, index }: { a: Answer; index: number }) {
  const total = a.marking.reduce((s, [, m]) => s + m, 0);
  return (
    <article className="part" id={`part-${index}`} aria-labelledby={`part-${index}-h`}>
      <h2 id={`part-${index}-h`}>
        {a.label ?? 'The question'} <span className="part__marks">{a.marks} marks</span>
      </h2>
      <div className="sheet sheet--paper">
        <Prose lines={a.prompt} />
        {a.figure ? <Listing code={a.figure.code} caption={a.figure.caption} /> : null}
      </div>

      <h3>How to approach it</h3>
      <ol className="steps">
        {a.approach.map((s, i) => (
          <li key={i}>
            <Inline text={s} />
          </li>
        ))}
      </ol>

      {a.written ? (
        <>
          <h3>Model answer</h3>
          <dl className="written">
            {a.written.map((w) => (
              <div key={w.heading}>
                <dt>{w.heading}</dt>
                {w.points.map((p, i) => (
                  <dd key={i}>
                    <Inline text={p} />
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </>
      ) : null}

      {a.code ? (
        <>
          <h3>Answer, run and checked</h3>
          <Notebook id={a.code} cells={a.cells} />
        </>
      ) : null}

      <div className="split">
        <div>
          <h3>Where the marks go</h3>
          <div className="table-scroll">
          <table className="table table--marks">
            <thead>
              <tr>
                <th scope="col">Point</th>
                <th scope="col" className="num">
                  Marks
                </th>
              </tr>
            </thead>
            <tbody>
              {a.marking.map(([c, m]) => (
                <tr key={c}>
                  <td>{c}</td>
                  <td className="num">{m}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td className="num">{total}</td>
              </tr>
            </tfoot>
          </table>
          </div>
          <p className="caption">A suggested split for practice, not UTP’s official scheme.</p>
        </div>
        <div>
          <h3>Traps</h3>
          <ul className="traps">
            {a.traps.map((t, i) => (
              <li key={i}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function QuestionScreen({ id }: { id: string }) {
  const found = findQuestion(id);
  const { progress, toggleReady } = useProgress();
  useEffect(() => {
    if (found) document.title = `${found.paper.label} ${found.question.number}: ${found.question.title} | OAS5073 Study Lab`;
    return () => {
      document.title = 'OAS5073 Study Lab: Data Analytical Programming';
    };
  }, [found]);
  if (!found) return <NotFound />;
  const { paper, question } = found;

  const order = allPapers.flatMap((p) => p.questions.map((q) => q.id));
  const at = order.indexOf(question.id);
  const prev = at > 0 ? findQuestion(order[at - 1]) : undefined;
  const next = at < order.length - 1 ? findQuestion(order[at + 1]) : undefined;
  const ready = !!progress.ready[question.id];

  return (
    <>
      <Masthead>
        <div className="page-head">
          <p className="crumbs">
            <a href="#/papers">Past papers</a> <span aria-hidden="true">/</span> <a href={`#/papers/${paper.id}`}>{paper.practice ? 'Practice paper' : paper.label}</a>
          </p>
          <h1>
            <span className="qnum">{question.number}</span> {question.title}
          </h1>
        </div>
      </Masthead>
    <div className="container page with-rail">
      <div className="main-col">
        {question.stem.length ? <Prose lines={question.stem} className="prose stem" /> : null}
        {question.answers.map((a, i) => (
          <AnswerPart key={i} a={a} index={i} />
        ))}
      </div>

      <aside className="rail" aria-label="This question">
        <div className="rail__inner">
          <p className="rail__figure">
            <span className="figure">{question.marks}</span> marks
          </p>
          <button type="button" className={`btn ${ready ? '' : 'btn--primary'}`} aria-pressed={ready} onClick={() => toggleReady(question.id)}>
            {ready ? 'Marked ready' : 'I can answer this'}
          </button>
          {question.answers.length > 1 ? (
            <nav aria-label="Parts">
              <ul className="rail__list">
                {question.answers.map((a, i) => (
                  <li key={i}>
                    <button type="button" className="linkish" onClick={() => document.getElementById(`part-${i}`)?.scrollIntoView({ behavior: 'smooth' })}>
                      {a.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <p className="rail__label">Topics</p>
          <ul className="rail__list">
            {question.topics.map((t) => (
              <li key={t}>
                <a href={`#/topics/${t}`}>{findTopic(t)?.title}</a>
              </li>
            ))}
          </ul>
          <p className="rail__label">Move on</p>
          <ul className="rail__list">
            {prev ? (
              <li>
                <a href={`#/q/${prev.question.id}`}>Previous: {prev.paper.practice ? 'Practice' : prev.paper.label} {prev.question.number}</a>
              </li>
            ) : null}
            {next ? (
              <li>
                <a href={`#/q/${next.question.id}`}>Next: {next.paper.practice ? 'Practice' : next.paper.label} {next.question.number}</a>
              </li>
            ) : null}
          </ul>
        </div>
      </aside>
    </div>
    </>
  );
}
