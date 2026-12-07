import { patternOrder, papers, slotReadings } from '../content/papers';
import { topics } from '../content/topics';
import { useProgress } from '../lib/progress';

const allChecks = topics.flatMap((t) => t.checks);
const realQuestions = papers.flatMap((p) => p.questions);

export function Home() {
  const { progress } = useProgress();
  const readyCount = realQuestions.filter((q) => progress.ready[q.id]).length;
  const answered = allChecks.filter((c) => progress.checks[c.id] !== undefined);
  const right = answered.filter((c) => progress.checks[c.id] === c.answer).length;
  const slots = ['Q1', 'Q2', 'Q3', 'Q4'];

  const practiceTotal = Object.values(progress.practice.marks).reduce((a, b) => a + b, 0);
  const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
  const stats = [
    { value: readyCount, of: realQuestions.length, label: 'past-paper questions you marked ready' },
    { value: right, of: allChecks.length, label: `topic checks answered right${answered.length > right ? `, ${answered.length - right} missed` : ''}` },
    { value: practiceTotal, of: 100, label: 'your self-marked practice paper' },
  ];

  return (
    <>
      <header className="masthead masthead--home">
        <div className="container home-head">
          <div className="home-head__text">
            <p className="kicker">UTP OAS5073 · Data Analytical Programming</p>
            <h1>Four questions, four hours, one notebook.</h1>
            <p className="lead">Every OAS5073 final so far, answered, run and explained, with the syllabus behind it.</p>
            <div className="actions">
              <a className="btn btn--primary" href="#/papers/may-2026">
                Start with May 2026
              </a>
              <a className="btn btn--ghost" href="#/practice">
                Sit the practice paper
              </a>
            </div>
            <ul className="home-head__facts" aria-label="What is inside">
              <li>
                <b className="figure">{realQuestions.length}</b> past-paper questions
              </li>
              <li>
                <b className="figure">{topics.length}</b> topics
              </li>
              <li>
                <b className="figure">{allChecks.length}</b> self-checks
              </li>
            </ul>
          </div>

          <figure className="sheet pattern">
            <div className="sheet__head">
              <h2 className="sheet__title">What each question has asked</h2>
              <p className="sheet__meta">Four sittings, 2024 to 2026</p>
            </div>
            <div className="table-scroll">
              <table className="table pattern__table">
                <thead>
                  <tr>
                    <th scope="col">Slot</th>
                    {patternOrder.map((p) => (
                      <th scope="col" key={p.id}>
                        {p.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {slots.map((slot) => (
                    <tr key={slot} className={slot === 'Q2' ? 'is-marked' : undefined}>
                      <th scope="row">
                        <span className="slot">{slot}</span>
                      </th>
                      {patternOrder.map((p) => {
                        const q = p.questions.find((x) => x.number === slot)!;
                        return (
                          <td key={p.id}>
                            <a href={`#/q/${q.id}`}>{q.short}</a>
                            {progress.ready[q.id] ? <span className="tick"> ready</span> : null}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption>
              <span className="swatch" aria-hidden="true" /> Q2 has been the same feedback-ratings question in every sitting. Each cell opens the full answer.
            </figcaption>
          </figure>
        </div>
      </header>

      <section className="band band--yellow">
        <div className="container">
          <h2>Where you stand</h2>
          <div className="stats">
            {stats.map((st) => (
              <div key={st.label}>
                <b className="figure">
                  {st.value}
                  <small> of {st.of}</small>
                </b>
                <span className="meter" aria-hidden="true">
                  <i style={{ width: `${pct(st.value, st.of)}%` }} />
                </span>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
          {readyCount === 0 ? <p className="hint">Open a question, cover the answer, write your own in Jupyter, then mark it ready once you can do it unaided.</p> : null}
        </div>
      </section>

      <div className="container page page--home">
        <section className="reading">
          <h2>How to read the pattern</h2>
          <ol className="slots">
            {slots.map((s) => (
              <li key={s} className={s === 'Q2' ? 'is-marked' : undefined}>
                <span className="slot">{s}</span>
                <p>{slotReadings[s]}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
