import { useCallback, useEffect, useState } from 'react';
import { CourseDrawer } from './components/CourseDrawer';
import { ExercisesView } from './components/ExercisesView';
import { LabsView } from './components/LabsView';
import { MockExamView } from './components/MockExamView';
import { OverviewView } from './components/OverviewView';
import { PastPapersView } from './components/PastPapersView';
import { ReferenceView } from './components/ReferenceView';
import { TopNav } from './components/TopNav';
import { TopicsView } from './components/TopicsView';
import { useStudyState } from './hooks/useStudyState';
import type { RouteView } from './types';

interface ParsedRoute {
  view: RouteView;
  param1?: string;
  param2?: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'overview' };
  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0] as RouteView;
  const allowed: RouteView[] = [
    'overview',
    'papers',
    'exercises',
    'topics',
    'labs',
    'reference',
    'mock',
  ];
  if (!allowed.includes(head)) return { view: 'overview' };
  return { view: head, param1: parts[1], param2: parts[2] };
}

export function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash(window.location.hash));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    state,
    toggleMasteredQuestion,
    toggleCompletedTopic,
    setWorkingDraft,
    setTopicNote,
    setCheckAnswer,
    setMockWorking,
    setMockMark,
    setMockSubmitted,
    setMockRemainingSeconds,
    resetMockExam,
    recordLastVisited,
  } = useStudyState();

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((hash: string) => {
    const normalized = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setRoute(parseHash(normalized));
    }
  }, []);

  const handleRecordVisit = useCallback(
    (label: string, hash: string) => {
      const parsed = parseHash(hash);
      recordLastVisited(parsed.view, label, hash);
    },
    [recordLastVisited],
  );

  return (
    <div className="app-shell">
      <TopNav
        activeRoute={route.view}
        onNavigate={navigate}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="main-workspace">
        <div className="container">
          {route.view === 'overview' ? (
            <OverviewView state={state} onNavigate={navigate} />
          ) : null}

          {route.view === 'papers' ? (
            <PastPapersView
              paperId={route.param1}
              questionId={route.param2}
              state={state}
              onNavigate={navigate}
              onToggleMastered={toggleMasteredQuestion}
              onSetDraft={setWorkingDraft}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}

          {route.view === 'exercises' ? (
            <ExercisesView
              setId={route.param1}
              state={state}
              onNavigate={navigate}
              onToggleMastered={toggleMasteredQuestion}
              onSetDraft={setWorkingDraft}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}

          {route.view === 'topics' ? (
            <TopicsView
              topicId={route.param1}
              state={state}
              onNavigate={navigate}
              onToggleCompleted={toggleCompletedTopic}
              onSetCheckAnswer={setCheckAnswer}
              onSetNote={setTopicNote}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}

          {route.view === 'labs' ? (
            <LabsView
              labId={route.param1}
              onNavigate={navigate}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}

          {route.view === 'reference' ? (
            <ReferenceView
              tab={route.param1}
              onNavigate={navigate}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}

          {route.view === 'mock' ? (
            <MockExamView
              state={state}
              onNavigate={navigate}
              onSetWorking={setMockWorking}
              onSetMark={setMockMark}
              onSetSubmitted={setMockSubmitted}
              onSetRemainingSeconds={setMockRemainingSeconds}
              onResetMock={resetMockExam}
              onRecordVisit={handleRecordVisit}
            />
          ) : null}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container app-footer__inner">
          <span>OAS5073 Data Analytical Programming Study Lab (Universiti Teknologi PETRONAS)</span>
          <span>All Python answers verified on Python 3.11 with NumPy and Pandas. Progress saves locally.</span>
        </div>
      </footer>

      <CourseDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
        state={state}
      />
    </div>
  );
}

export default App;
