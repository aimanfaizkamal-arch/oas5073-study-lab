import { BookOpen, ClipboardCheck, FileCode2, FlaskConical, LayoutGrid, ListChecks, Menu, Timer } from 'lucide-react';
import type { RouteView } from '../types';

interface TopNavProps {
  activeRoute: RouteView;
  onNavigate: (hash: string) => void;
  onOpenDrawer: () => void;
}

const NAV_ITEMS: { route: RouteView; label: string; hash: string; icon: typeof LayoutGrid }[] = [
  { route: 'overview', label: 'Overview', hash: '#overview', icon: LayoutGrid },
  { route: 'papers', label: 'Past papers', hash: '#papers', icon: FileCode2 },
  { route: 'exercises', label: 'Exercises', hash: '#exercises', icon: ListChecks },
  { route: 'topics', label: 'Topics', hash: '#topics', icon: BookOpen },
  { route: 'labs', label: 'Labs', hash: '#labs', icon: FlaskConical },
  { route: 'reference', label: 'Reference', hash: '#reference', icon: ClipboardCheck },
];

export function TopNav({ activeRoute, onNavigate, onOpenDrawer }: TopNavProps) {
  return (
    <header className="top-nav">
      <div className="container top-nav__inner">
        <a
          href="#overview"
          className="brand-link"
          aria-label="OAS5073 Study Lab home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#overview');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            PY
          </span>
          <span>OAS5073 Study Lab</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ route, label, hash, icon: Icon }) => (
            <a
              key={route}
              href={hash}
              className={`nav-link${activeRoute === route ? ' is-active' : ''}`}
              aria-current={activeRoute === route ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(hash);
              }}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#mock"
            className={`btn btn--sm${activeRoute === 'mock' ? ' btn--primary' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#mock');
            }}
          >
            <Timer size={15} aria-hidden="true" />
            <span>Mock exam</span>
          </a>
          <button
            type="button"
            className="btn btn--sm btn--ghost"
            aria-label="Open course menu"
            onClick={onOpenDrawer}
          >
            <Menu size={18} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
