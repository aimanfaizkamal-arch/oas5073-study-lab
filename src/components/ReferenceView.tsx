import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import {
  CHEAT_SHEET_ITEMS,
  EXAM_TRAPS,
  METHOD_DECISIONS,
  SUBMISSION_CHECKLIST,
} from '../data/reference';
import { CodeBlock } from './CodeBlock';

interface ReferenceViewProps {
  tab?: string;
  onNavigate: (hash: string) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

type RefTab = 'cheatsheet' | 'which-method' | 'traps' | 'checklist';

const REF_TABS: { id: RefTab; label: string }[] = [
  { id: 'cheatsheet', label: 'Python cheat sheet' },
  { id: 'which-method', label: 'Which method?' },
  { id: 'traps', label: 'Top 10 exam traps' },
  { id: 'checklist', label: 'Submission & sources' },
];

export function ReferenceView({ tab, onNavigate, onRecordVisit }: ReferenceViewProps) {
  const activeTab: RefTab = REF_TABS.some((t) => t.id === tab) ? (tab as RefTab) : 'cheatsheet';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>(METHOD_DECISIONS[0].id);

  useEffect(() => {
    const label = REF_TABS.find((t) => t.id === activeTab)?.label ?? 'Reference';
    onRecordVisit(`Reference: ${label}`, `#reference/${activeTab}`);
  }, [activeTab, onRecordVisit]);

  const filteredCheatSheet = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEAT_SHEET_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.syntax.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.examNote.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const selectedDecision =
    METHOD_DECISIONS.find((d) => d.id === selectedDecisionId) ?? METHOD_DECISIONS[0];

  return (
    <div className="workspace-stack">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#overview');
          }}
        >
          Overview
        </a>
        <span aria-hidden="true">/</span>
        <span>Reference</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">OAS5073 Open-Book Exam Reference</h1>
          <p className="page-header__sub">
            Fast syntax lookup, task-to-method selector, top ten exam traps, ULearnX submission rules, and
            assigned course textbook sources.
          </p>
        </div>
      </section>

      <div className="tab-strip" role="tablist" aria-label="Reference sections">
        {REF_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === activeTab}
            className={`tab-btn${t.id === activeTab ? ' is-active' : ''}`}
            onClick={() => onNavigate(`#reference/${t.id}`)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* CHEAT SHEET */}
      {activeTab === 'cheatsheet' ? (
        <section className="section-stack">
          <div className="grid-2">
            <div className="field-group">
              <label htmlFor="ref-search" className="field-label">
                Search Python, NumPy, Pandas, or Matplotlib
              </label>
              <input
                id="ref-search"
                type="search"
                className="input"
                placeholder="Search e.g. randint, ddof, loc, map, tight_layout..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <span className="field-helper">
                Showing {filteredCheatSheet.length} of {CHEAT_SHEET_ITEMS.length} exam patterns.
              </span>
            </div>
            <div className="field-group">
              <label htmlFor="ref-cat" className="field-label">
                Library category
              </label>
              <select
                id="ref-cat"
                className="select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="all">All libraries</option>
                <option value="Python core">Python core</option>
                <option value="NumPy">NumPy</option>
                <option value="Statistics">Statistics</option>
                <option value="Pandas">Pandas</option>
                <option value="Matplotlib">Matplotlib</option>
              </select>
              <span className="field-helper">Filter by module.</span>
            </div>
          </div>

          {filteredCheatSheet.length === 0 ? (
            <div className="surface-well section-stack">
              <p>No syntax entries matched "{query}".</p>
              <div>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                  }}
                >
                  <Search size={14} aria-hidden="true" />
                  <span>Clear search filters</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Library</th>
                    <th>Function / pattern</th>
                    <th>Syntax</th>
                    <th>Exam usage note</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCheatSheet.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <span className="chip">{item.category}</span>
                      </td>
                      <td>
                        <strong>{item.name}</strong>
                        <p className="field-helper">{item.purpose}</p>
                      </td>
                      <td>
                        <code className="chip chip--mono">{item.syntax}</code>
                      </td>
                      <td>{item.examNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : null}

      {/* WHICH METHOD SELECTOR */}
      {activeTab === 'which-method' ? (
        <section className="surface-panel workspace-stack">
          <div className="field-group">
            <label htmlFor="method-select" className="field-label">
              What exam task do you need to solve?
            </label>
            <select
              id="method-select"
              className="select"
              value={selectedDecision.id}
              onChange={(e) => setSelectedDecisionId(e.target.value)}
            >
              {METHOD_DECISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.scenario}
                </option>
              ))}
            </select>
            <span className="field-helper">
              Choose a scenario to view the exact recommended Python approach and trap to avoid.
            </span>
          </div>

          <div className="section-stack">
            <h2>{selectedDecision.recommended}</h2>
            <p className="callout-plain">{selectedDecision.why}</p>
            <CodeBlock label="Recommended exam code" code={selectedDecision.code} />
            <div className="callout-trap">
              <p>
                <strong>Pitfall to avoid:</strong> {selectedDecision.pitfall}
              </p>
            </div>
            <div>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => onNavigate(`#topics/${selectedDecision.topicId}`)}
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>Open topic lesson</span>
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* TOP 10 TRAPS */}
      {activeTab === 'traps' ? (
        <section className="surface-panel section-stack">
          <h2>Top ten OAS5073 mark-losers</h2>
          <p className="field-helper">
            Every trap below appeared in at least one UTP OAS5073 exam paper from 2024 to 2026.
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Trap</th>
                  <th>Where tested</th>
                  <th>Common mistake</th>
                  <th>Correct approach</th>
                </tr>
              </thead>
              <tbody>
                {EXAM_TRAPS.map((trap) => (
                  <tr key={trap.id}>
                    <td>
                      <strong>{trap.title}</strong>
                    </td>
                    <td>{trap.whereSeen}</td>
                    <td>
                      <span className="chip chip--risk">{trap.mistake}</span>
                    </td>
                    <td>
                      <span className="chip chip--accent">{trap.correctApproach}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* SUBMISSION CHECKLIST & SOURCES */}
      {activeTab === 'checklist' ? (
        <div className="grid-2">
          <section className="surface-panel section-stack">
            <h2>UTP ULearnX open-book submission checklist</h2>
            <ul className="bullet-list">
              {SUBMISSION_CHECKLIST.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>

          <section className="surface-panel section-stack">
            <h2>Course sources integrated into this study lab</h2>
            <ul className="bullet-list">
              <li>
                <strong>UTP Final Examination Papers (OAS5073):</strong> May 2024 Semester (11 Aug 2024),
                January 2025 Semester (11 Apr 2025), September 2025 Semester (6 Dec 2025), and May 2026
                Semester (16 Aug 2026).
              </li>
              <li>
                <strong>Fabio Nelli (2018), Python Data Analytics (Apress):</strong> Chapter 3 (The NumPy
                Library: ndarray, slicing views vs copies, broadcasting, dot product, apply_along_axis,
                genfromtxt) and Chapter 4 (The pandas Library: Series, DataFrame, index alignment, NaN
                handling, reindex, corr/cov, MultiIndex).
              </li>
              <li>
                <strong>UTP OAS5073 Lecturer Notes and Exercises:</strong> Control Structures (Payment File
                Automation &amp; MyPerfect.py), Basic Data Structures Exercise Sheet (6 exercises + List vs
                Dictionary table), and Program Control Flow Self-Learning Exercises (6 exercises).
              </li>
            </ul>
          </section>
        </div>
      ) : null}
    </div>
  );
}
