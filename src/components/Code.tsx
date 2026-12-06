import { useState } from 'react';
import { tokenize } from '../lib/highlight';

export function Highlighted({ code }: { code: string }) {
  return (
    <>
      {tokenize(code).map((tok, i) =>
        tok.t === 'plain' ? tok.v : (
          <span key={i} className={`tok-${tok.t}`}>
            {tok.v}
          </span>
        ),
      )}
    </>
  );
}

export function CopyButton({ text, label = 'Copy', onDark = false }: { text: string; label?: string; onDark?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={onDark ? 'btn btn--ink' : 'btn'}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {
          setDone(false);
        }
      }}
    >
      <span aria-live="polite">{done ? 'Copied' : label}</span>
    </button>
  );
}

/** A plain listing on the ink band, as the paper prints it. */
export function Listing({ code, caption, language = 'python' }: { code: string; caption?: string; language?: 'python' | 'text' }) {
  return (
    <figure className="listing">
      <pre className="code">
        <code>{language === 'python' ? <Highlighted code={code} /> : code}</code>
      </pre>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
