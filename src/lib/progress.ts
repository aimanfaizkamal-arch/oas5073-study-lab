import { useCallback, useSyncExternalStore } from 'react';

export interface Progress {
  ready: Record<string, boolean>;
  checks: Record<string, number>;
  practice: { startedAt: number | null; pausedLeft: number | null; marks: Record<string, number> };
}

const KEY = 'oas5073-study-lab-v2';
const EMPTY: Progress = { ready: {}, checks: {}, practice: { startedAt: null, pausedLeft: null, marks: {} } };

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = JSON.parse(raw);
    return { ...EMPTY, ...p, practice: { ...EMPTY.practice, ...(p.practice ?? {}) } };
  } catch {
    return EMPTY;
  }
}

let current = load();
const listeners = new Set<() => void>();

export function update(fn: (p: Progress) => Progress) {
  current = fn(current);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* private mode: progress lasts for this visit only */
  }
  listeners.forEach((l) => l());
}

export function useProgress() {
  const progress = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
  );
  const toggleReady = useCallback((id: string) => update((p) => ({ ...p, ready: { ...p.ready, [id]: !p.ready[id] } })), []);
  const answerCheck = useCallback((id: string, i: number) => update((p) => ({ ...p, checks: { ...p.checks, [id]: i } })), []);
  return { progress, toggleReady, answerCheck };
}
