import { Fragment, type ReactNode } from 'react';

/** Inline marks: `code` and **bold**. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*/g;
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(<Fragment key={k++}>{text.slice(last, i)}</Fragment>);
    if (m[1]) parts.push(<code key={k++}>{m[1]}</code>);
    else parts.push(<strong key={k++}>{m[2]}</strong>);
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}

/** Paragraphs, with runs of "- " lines grouped into a list. */
export function Prose({ lines, className }: { lines: string[]; className?: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      blocks.push(
        <ul key={blocks.length}>
          {list.map((l, i) => (
            <li key={i}>
              <Inline text={l} />
            </li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const line of lines) {
    if (line.startsWith('- ')) list.push(line.slice(2));
    else {
      flush();
      blocks.push(
        <p key={blocks.length}>
          <Inline text={line} />
        </p>,
      );
    }
  }
  flush();
  return <div className={className ?? 'prose'}>{blocks}</div>;
}
