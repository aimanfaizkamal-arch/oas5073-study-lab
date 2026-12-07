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
  const readings = [
    { value: readyCount, of: realQuestions.length, label: 'past-paper questions you marked ready' },
    { value: right, of: allChecks.length, label: `topic checks answered right${answered.length > right ? `, ${answered.length - right} missed` : ''}` },
    { value: practiceTotal, of: 100, label: 'your self-marked practice paper' },
  ];

  return (
    <div className="container page">
      <section className="home-head">
        <h1>Four questions, four hours, one notebook.</h1>
        <div className="home-head__side">
          <p className="lead">Every OAS5073 final so far, answered, run and explained, with the syllabus behind it.</p>
          <div className="actions">
            <a className="btn btn--primary" href="#/papers/may-2026">
              Start with May 2026
            </a>
            <a className="btn" href="#/practice">
              Sit the practice paper
            </a>
          </div>
        </div>
      </section>

      <figure className="panel pattern">
        <div className="panel__head">
          <h2 className="panel__title">What each question has asked</h2>
          <p className="panel__meta">Four sittings, 2024 to 2026</p>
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
                  <th scope="row" className="num">
                    {slot}
                  </th>
                  {patternOrder.map((p) => {
                    const q = p.questions.find((x) => x.number === slot)!;
                    return (
                      <td key={p.id}>
                        <a href={`#/q/${q.id}`}>{q.short}</a>
                        {progress.ready[q.id] ? <span className="tick">ready</span> : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption>Q2 has been the same feedback-ratings question in every sitting. Each cell opens the full answer.</figcaption>
      </figure>

      <section className="standing">
        <h2>Where you stand</h2>
        <div className="readings">
          {readings.map((r) => (
            <div className="reading" key={r.label}>
              <p className="reading__value figure">
                {r.value}
                <small> / {r.of}</small>
              </p>
              <span className="meter" aria-hidden="true">
                <i style={{ transform: `scaleX(${r.of ? r.value / r.of : 0})` }} />
              </span>
              <p className="reading__label">{r.label}</p>
            </div>
          ))}
        </div>
        {readyCount === 0 ? <p className="hint">Open a question, cover the answer, write your own in Jupyter, then mark it ready once you can do it unaided.</p> : null}
      </section>

      <section className="reading-guide">
        <h2>How to read the pattern</h2>
        <ol className="trail">
          {slots.map((s) => (
            <li key={s} className={s === 'Q2' ? 'is-marked' : undefined}>
              <span className="trail__slot figure">{s}</span>
              <p>{slotReadings[s]}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
