import { exerciseSets } from '../content/exercises';
import { CopyButton, Listing } from '../components/Code';
import { Flow } from '../components/Flow';
import { Notebook } from '../components/Notebook';
import { Masthead } from '../components/Masthead';
import { Inline, Prose } from '../components/Text';

export function Exercises({ setId }: { setId?: string }) {
  const set = exerciseSets.find((s) => s.id === setId) ?? exerciseSets[0];
  return (
    <>
      <Masthead>
        <div className="page-head">
          <h1>Lecturer exercises</h1>
          <p className="lead">Every exercise from the course sheets, answered and run. Try each one in Jupyter before you open the code.</p>
          <nav className="tabs" aria-label="Exercise sheets">
            {exerciseSets.map((s) => (
              <a key={s.id} href={`#/exercises/${s.id}`} aria-current={s.id === set.id ? 'page' : undefined}>
                {s.title}
              </a>
            ))}
          </nav>
          <p className="caption">Source: {set.source}</p>
        </div>
      </Masthead>
    <div className="container page with-rail">
      <div className="main-col">

        {set.exercises.map((ex) => (
          <article key={ex.id} className="part" id={ex.id} aria-labelledby={`${ex.id}-h`}>
            <h2 id={`${ex.id}-h`}>
              <span className="part__number">{ex.number}</span> {ex.title}
            </h2>
            <div className="sheet sheet--paper">
              <Prose lines={ex.prompt} />
            </div>
            {ex.written ? (
              <dl className="written">
                {ex.written.map((w) => (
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
            {ex.code ? <Notebook id={ex.code} /> : null}
            {ex.notes.length ? (
              <ul className="notes">
                {ex.notes.map((n, k) => (
                  <li key={k}>
                    <Inline text={n} />
                  </li>
                ))}
              </ul>
            ) : null}
            {ex.flow?.map((f) => (
              <div key={f.title} className="flow-block">
                <h3>Flowchart: {f.title}</h3>
                <div className="flow-block__grid">
                  <Flow title={f.title} steps={f.steps} />
                  <div>
                    <Listing code={f.plantuml} caption="PlantUML source: paste into plantuml.com to draw it" language="text" />
                    <CopyButton text={f.plantuml} label="Copy PlantUML" />
                  </div>
                </div>
              </div>
            ))}
          </article>
        ))}
      </div>
      <aside className="rail" aria-label="On this sheet">
        <div className="rail__inner">
          <p className="rail__label">On this sheet</p>
          <ul className="rail__list">
            {set.exercises.map((ex) => (
              <li key={ex.id}>
                <button type="button" className="linkish" onClick={() => document.getElementById(ex.id)?.scrollIntoView({ behavior: 'smooth' })}>
                  {ex.number}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
    </>
  );
}
