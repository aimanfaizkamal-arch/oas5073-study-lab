import { topics } from '../content/topics';
import { courseFacts, docs, examDay, outcomes, submissionHistory } from '../content/reference';
import { Masthead } from '../components/Masthead';
import { Inline } from '../components/Text';

export function Reference() {
  return (
    <>
      <Masthead>
        <div className="page-head">
          <h1>Exam day</h1>
          <p className="lead">What to set up, how to write each answer, and how to hand it in, from the instructions on the four past papers.</p>
        </div>
      </Masthead>
      <div className="container page">

      <div className="columns columns--steps">
        {examDay.map((block) => (
          <section key={block.heading} className="card">
            <h2>{block.heading}</h2>
            <ol className="steps">
              {block.items.map((item, i) => (
                <li key={i}>
                  <Inline text={item} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section className="band">
        <h2>How each sitting was submitted</h2>
        <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Sitting</th>
              <th scope="col">Upload</th>
            </tr>
          </thead>
          <tbody>
            {submissionHistory.map(([s, u]) => (
              <tr key={s}>
                <th scope="row">{s}</th>
                <td>{u}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </section>

      <section>
        <h2>Cheat sheet</h2>
        <p className="lead">Every call from the topic pages on one sheet, to keep open during the open-book exam.</p>
        {topics.map((t) => (
          <div key={t.id} className="cheat">
            <h3>
              <a href={`#/topics/${t.id}`}>{t.title}</a>
            </h3>
            <div className="table-scroll">
            <table className="table table--calls">
              <tbody>
                {t.calls.map(([call, what]) => (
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
          </div>
        ))}
      </section>

      <div className="columns columns--two">
        <section>
          <h2>The course</h2>
          <dl className="facts">
            {courseFacts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h3>Learning outcomes</h3>
          <ol className="steps">
            {outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Official documentation</h2>
          <ul className="links">
            {docs.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      </div>
    </>
  );
}
