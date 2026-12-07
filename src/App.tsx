import { useEffect, useState } from 'react';
import { buildMeta } from './lib/outputs';
import { useRoute } from './lib/route';
import { Exercises } from './screens/Exercises';
import { Home } from './screens/Home';
import { PaperScreen, PapersIndex } from './screens/Papers';
import { Practice } from './screens/Practice';
import { QuestionScreen } from './screens/Question';
import { Reference } from './screens/Reference';
import { TopicScreen, TopicsIndex } from './screens/Topics';

const NAV: [string, string][] = [
  ['papers', 'Past papers'],
  ['topics', 'Topics'],
  ['exercises', 'Exercises'],
  ['practice', 'Practice paper'],
  ['reference', 'Exam day'],
];

function section(view: string) {
  if (view === 'q') return 'papers';
  return view;
}

export function App() {
  const route = useRoute();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [route.view, route.a]);

  let screen;
  switch (route.view) {
    case 'papers':
      screen = route.a ? <PaperScreen id={route.a} /> : <PapersIndex />;
      break;
    case 'q':
      screen = <QuestionScreen id={route.a ?? ''} />;
      break;
    case 'topics':
      screen = route.a ? <TopicScreen id={route.a} /> : <TopicsIndex />;
      break;
    case 'exercises':
      screen = <Exercises setId={route.a} />;
      break;
    case 'practice':
      screen = <Practice />;
      break;
    case 'reference':
      screen = <Reference />;
      break;
    default:
      screen = <Home />;
  }

  const active = section(route.view);
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <header className="topbar">
        <div className="container topbar__inner">
          <a className="wordmark" href="#/" aria-label="OAS5073 Study Lab, home">
            <svg className="wordmark__mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="1" y="1" width="30" height="30" rx="8" />
              <path d="M7 10.5l4.5 5.5L7 21.5M14 10.5l4.5 5.5-4.5 5.5" />
              <path className="wordmark__cursor" d="M21.5 21.5h4" />
            </svg>
            <span className="wordmark__text">
              OAS5073 <span>Study Lab</span>
            </span>
          </a>
          <button type="button" className="btn topbar__menu" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu((m) => !m)}>
            Menu
          </button>
          <nav id="nav" className={`topbar__nav ${menu ? 'is-open' : ''}`} aria-label="Main">
            {NAV.map(([key, label]) => (
              <a key={key} href={`#/${key}`} aria-current={active === key ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {screen}
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <p>
            OAS5073 Data Analytical Programming, Universiti Teknologi PETRONAS. A personal revision lab built from the course notes and past papers; not an official UTP site.
          </p>
          <p>
            Every answer was run on Python {buildMeta.python} with NumPy {buildMeta.numpy}, pandas {buildMeta.pandas} and Matplotlib {buildMeta.matplotlib} on {buildMeta.date}. Progress is saved in this browser only.
          </p>
        </div>
      </footer>
    </>
  );
}
