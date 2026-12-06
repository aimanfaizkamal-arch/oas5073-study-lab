import type { FlowStep } from '../content/types';

const W = 310;

function Shape({ step }: { step: FlowStep }) {
  const h = step.kind === 'decision' ? 76 : 48;
  const label = step.text;
  let shape;
  if (step.kind === 'start' || step.kind === 'end') shape = <rect x="1" y="1" width={W - 2} height={h - 2} rx={(h - 2) / 2} />;
  else if (step.kind === 'io') shape = <polygon points={`22,1 ${W - 1},1 ${W - 22},${h - 1} 1,${h - 1}`} />;
  else if (step.kind === 'decision') shape = <polygon points={`${W / 2},1 ${W - 1},${h / 2} ${W / 2},${h - 1} 1,${h / 2}`} />;
  else shape = <rect x="1" y="1" width={W - 2} height={h - 2} />;
  return (
    <svg className={`flow__shape flow__shape--${step.kind}`} width={W} height={h} viewBox={`0 0 ${W} ${h}`} aria-hidden="true">
      {shape}
      <text x={W / 2} y={h / 2} dominantBaseline="middle" textAnchor="middle">
        {label.length > 40 ? `${label.slice(0, 39)}…` : label}
      </text>
    </svg>
  );
}

/** A flowchart drawn from the algorithm's own steps, one symbol per step. */
export function Flow({ title, steps }: { title: string; steps: FlowStep[] }) {
  return (
    <figure className="flow" aria-label={`Flowchart: ${title}`}>
      <ol className="flow__steps">
        {steps.map((s, i) => (
          <li key={i} className="flow__step">
            <Shape step={s} />
            <div className="flow__text">
              <span className="visually-hidden">{s.kind}: {s.text}</span>
              {s.kind === 'decision' ? (
                <dl className="flow__branches">
                  <dt>Yes</dt>
                  <dd>{s.yes}</dd>
                  <dt>No</dt>
                  <dd>{s.no}</dd>
                </dl>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <figcaption>{title}</figcaption>
    </figure>
  );
}
