import type { Check } from '../content/types';
import { useProgress } from '../lib/progress';
import { Highlighted } from './Code';
import { Inline } from './Text';

export function Checks({ checks }: { checks: Check[] }) {
  const { progress, answerCheck } = useProgress();
  return (
    <ol className="checks">
      {checks.map((c) => {
        const picked = progress.checks[c.id];
        const answered = picked !== undefined;
        return (
          <li key={c.id} className="check">
            <fieldset>
              <legend>
                <Inline text={c.question} />
              </legend>
              {c.code ? (
                <pre className="code code--small">
                  <code>
                    <Highlighted code={c.code} />
                  </code>
                </pre>
              ) : null}
              <div className="check__options">
                {c.options.map((o, i) => {
                  const state = !answered ? '' : i === c.answer ? 'is-right' : i === picked ? 'is-wrong' : '';
                  return (
                    <label key={i} className={`option ${state}`}>
                      <input type="radio" name={c.id} checked={picked === i} onChange={() => answerCheck(c.id, i)} />
                      <span className="option__text">{o.includes('\n') ? <pre>{o}</pre> : <Inline text={o} />}</span>
                      {state === 'is-right' ? <span className="option__mark">correct answer</span> : null}
                      {state === 'is-wrong' ? <span className="option__mark">your answer</span> : null}
                    </label>
                  );
                })}
              </div>
              {answered ? (
                <p className="check__why" role="status">
                  {picked === c.answer ? 'Right. ' : 'Not quite. '}
                  <Inline text={c.why} />
                </p>
              ) : null}
            </fieldset>
          </li>
        );
      })}
    </ol>
  );
}
