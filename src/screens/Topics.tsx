import { allPapers } from '../content/papers';
import { findTopic, topics } from '../content/topics';
import { Checks } from '../components/Checks';
import { Notebook } from '../components/Notebook';
import { Masthead } from '../components/Masthead';
import { Inline, Prose } from '../components/Text';
import { useProgress } from '../lib/progress';
import { NotFound } from './Papers';

function questionsFor(topicId: string) {
  return allPapers.flatMap((p) => p.questions.filter((q) => q.topics.includes(topicId as never)).map((q) => ({ p, q })));
}

export function TopicsIndex() {
  const { progress } = useProgress();
  return (
    <>
      <Masthead>
        <div className="page-head">
          <h1>Topics</h1>
          <p className="lead">The seven syllabus topics, split where the exam splits them, plus the Big Data theory asked in September 2025.</p>
        </div>
      </Masthead>
      <div className="container page">
      <div className="table-scroll">
      <table className="table table--topics">
        <thead>
          <tr>
            <th scope="col">Topic</th>
            <th scope="col">Where the exam uses it</th>
            <th scope="col" className="num">
              Checks right
            </th>
          </tr>
        </thead>
        <tbody>
          {topics.map((t) => {
            const right = t.checks.filter((c) => progress.checks[c.id] === c.answer).length;
            return (
              <tr key={t.id}>
                <th scope="row">
                  <a href={`#/topics/${t.id}`}>{t.title}</a>
                </th>
                <td>{t.examUse}</td>
                <td className="num">
                  <span className="score">
                    <span className="meter meter--small" aria-hidden="true">
                      <i style={{ width: `${t.checks.length ? (right / t.checks.length) * 100 : 0}%` }} />
                    </span>
                    {right}/{t.checks.length}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      </div>
    </>
  );
}

export function TopicScreen({ id }: { id: string }) {
  const topic = findTopic(id);
  if (!topic) return <NotFound />;
  const asked = questionsFor(topic.id);
  const i = topics.indexOf(topic);
  const next = topics[i + 1];
  return (
    <>
      <Masthead>
        <div className="page-head">
          <p className="crumbs">
            <a href="#/topics">Topics</a>
          </p>
          <h1>{topic.title}</h1>
          <p className="lead">{topic.examUse}</p>
        </div>
      </Masthead>
    <div className="container page with-rail">
      <div className="main-col">

        <Prose lines={topic.summary} />

        <h2>The calls to know</h2>
        <div className="table-scroll">
        <table className="table table--calls">
          <thead>
            <tr>
              <th scope="col">Write</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {topic.calls.map(([call, what]) => (
              <tr key={call}>
                <td>
                  <code>{call}</code>
                </td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        {topic.written ? (
          <dl className="written">
            {topic.written.map((w) => (
              <div key={w.heading}>
                <dt>{w.heading}</dt>
                {w.points.map((p, k) => (
                  <dd key={k}>
                    <Inline text={p} />
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        ) : null}

        {topic.example ? (
          <>
            <h2>Worked example</h2>
            <Notebook id={topic.example} />
          </>
        ) : null}

        <h2>Traps</h2>
        <ul className="traps">
          {topic.traps.map((t, k) => (
            <li key={k}>
              <Inline text={t} />
            </li>
          ))}
        </ul>

        <h2>Check yourself</h2>
        <Checks checks={topic.checks} />
      </div>

      <aside className="rail" aria-label="This topic">
        <div className="rail__inner">
          <p className="rail__label">Syllabus</p>
          <p className="rail__text">{topic.syllabus}</p>
          {asked.length ? (
            <>
              <p className="rail__label">Asked in</p>
              <ul className="rail__list">
                {asked.map(({ p, q }) => (
                  <li key={q.id}>
                    <a href={`#/q/${q.id}`}>
                      {p.practice ? 'Practice' : p.label} {q.number}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {next ? (
            <>
              <p className="rail__label">Next topic</p>
              <p className="rail__text">
                <a href={`#/topics/${next.id}`}>{next.title}</a>
              </p>
            </>
          ) : null}
        </div>
      </aside>
    </div>
    </>
  );
}
