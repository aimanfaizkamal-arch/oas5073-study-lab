import { useSyncExternalStore } from 'react';
import runnerSource from '../../content/runner.py?raw';
import type { CellOutput } from '../content/types';

export type EngineState = 'idle' | 'loading' | 'ready' | 'failed';

let worker: Worker | null = null;
let state: EngineState = 'idle';
let failure = '';
let nextId = 1;
const pending = new Map<number, (r: { results?: CellOutput[][]; error?: string }) => void>();
const listeners = new Set<() => void>();

function setState(next: EngineState) {
  state = next;
  listeners.forEach((l) => l());
}

function start() {
  if (worker) return;
  worker = new Worker(new URL('./py.worker.ts', import.meta.url), { type: 'module' });
  setState('loading');
  worker.onmessage = (e) => {
    const msg = e.data;
    if (msg.type === 'ready') setState('ready');
    else if (msg.type === 'failed') {
      failure = msg.error;
      setState('failed');
    } else if (msg.type === 'result') {
      pending.get(msg.id)?.(msg);
      pending.delete(msg.id);
    }
  };
  worker.onerror = (e) => {
    failure = e.message || 'The Python worker stopped.';
    setState('failed');
  };
  worker.postMessage({ type: 'init', runner: runnerSource });
}

/** Run cells in a fresh namespace. Loads Python on first use (about 15 MB, cached afterwards). */
export function runCells(cells: string[]): Promise<{ results?: CellOutput[][]; error?: string }> {
  start();
  return new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    worker!.postMessage({ type: 'run', id, cells });
  });
}

/** Stop a long run by discarding the worker; the next run starts a new one. */
export function stopPython() {
  worker?.terminate();
  worker = null;
  pending.forEach((resolve) => resolve({ error: 'Stopped.' }));
  pending.clear();
  setState('idle');
}

export function useEngine(): { state: EngineState; failure: string } {
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
  return { state: s, failure };
}
