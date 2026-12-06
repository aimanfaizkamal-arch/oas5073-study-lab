import { useEffect, useState } from 'react';

export interface Route {
  view: string;
  a?: string;
  b?: string;
}

export function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').split('#')[0];
  const [view = '', a, b] = path.split('/').filter(Boolean);
  return { view: view || 'home', a, b };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash));
      const target = window.location.hash.split('#')[2];
      if (target) document.getElementById(target)?.scrollIntoView();
      else window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
