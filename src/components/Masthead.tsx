import type { ReactNode } from 'react';

/** The blue field under the top bar that carries each screen's title. */
export function Masthead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <header className={`masthead ${className ?? ''}`}>
      <div className="container masthead__inner">{children}</div>
    </header>
  );
}
