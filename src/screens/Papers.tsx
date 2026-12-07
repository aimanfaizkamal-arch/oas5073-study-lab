import { allPapers, papers, practicePaper } from '../content/papers';
import { findTopic } from '../content/topics';
import { Masthead } from '../components/Masthead';
import { useProgress } from '../lib/progress';

function PaperRow({ id }: { id: string }) {
  const p = allPapers.find((x) => x.id === id)!;
  return (
    <tr>
      <th scope="row">
        <a href={`#/papers/${p.id}`}>{p.practice ? 'Practice paper' : p.sitting.replace('Final examination, ', '')}</a>
      </th>
      <td>{p.date}</td>
      <td>
        {p.questions.map((q) => (
          <a key={q.id} className="qlink" href={`#/q/${q.id}`}>
            {q.number}
          </a>
        ))}
      </td>
      <td>
        <a href={p.notebook} download>
          Notebook
        </a>
      </td>
    </tr>
  );
}

export function PapersIndex() {
  return (
    <>
      <Masthead>
        <div className="page-head">
          <h1>Past papers</h1>
          <p className="lead">Four real sittings, newest first, and one practice paper in the same pattern. Each notebook opens in Jupyter with every answer ready to run.</p>
        </div>
      </Masthead>
      <div className="container page">
      <div className="table-scroll">
      <table className="table table--papers">
        <thead>
          <tr>
            <th scope="col">Sitting</th>
            <th scope="col">Date</th>
            <th scope="col">Questions</th>
            <th scope="col">Download</th>
          </tr>
        </thead>
        <tbody>
          {papers.map((p) => (
            <PaperRow key={p.id} id={p.id} />
          ))}
          <PaperRow id={practicePaper.id} />
        </tbody>
      </table>
      </div>
      </div>
    </>
  );
}

export function PaperScreen({ id }: { id: string }) {
  const paper = allPapers.find((p) => p.id === id);
  const { progress } = useProgress();
  if (!paper) return <NotFound />;
  return (
    <>
      <Masthead>
        <div className="page-head">
        <p className="crumbs">
          <a href="#/papers">Past papers</a>
        </p>
        <h1>{paper.sitting}</h1>
        <dl className="facts">
          <dt>Date</dt>
          <dd>{paper.date}</dd>
          <dt>Time</dt>
          <dd>{paper.time}</dd>
          <dt>Submission</dt>
          <dd>{paper.submission}</dd>
        </dl>
        {paper.note ? <p className="lead">{paper.note}</p> : null}
        <div className="actions">
          <a className="btn btn--primary" href={`#/q/${paper.questions[0].id}`}>
            Open {paper.questions[0].number}
          </a>
          <a className="btn" href={paper.notebook} download>
            Download the notebook
          </a>
        </div>
        </div>
      </Masthead>
      <div className="container page">
      <div className="table-scroll">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Question</th>
            <th scope="col">What it asks</th>
            <th scope="col">Topics</th>
            <th scope="col" className="num">
              Marks
            </th>
            <th scope="col">You</th>
          </tr>
        </thead>
        <tbody>
          {paper.questions.map((q) => (
            <tr key={q.id}>
              <th scope="row" className="num">
                {q.number}
              </th>
              <td>
                <a href={`#/q/${q.id}`}>{q.title}</a>
              </td>
              <td className="muted">
                {q.topics.map((t, i) => (
                  <span key={t}>
                    {i ? ', ' : ''}
                    <a href={`#/topics/${t}`}>{findTopic(t)?.title}</a>
                  </span>
                ))}
              </td>
              <td className="num">{q.marks}</td>
              <td>{progress.ready[q.id] ? <span className="pill pill--ready">Ready</span> : null}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3}>
              Total
            </th>
            <td className="num">{paper.questions.reduce((a, q) => a + q.marks, 0)}</td>
            <td />
          </tr>
        </tfoot>
      </table>
      </div>
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <div className="container page">
      <h1>Nothing at this address</h1>
      <p className="lead">The link may be from an older version of the lab.</p>
      <div className="actions">
        <a className="btn btn--primary" href="#/">
          Go to the start
        </a>
      </div>
    </div>
  );
}
