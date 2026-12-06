import data from '../generated/outputs.json';
import meta from '../generated/meta.json';
import type { CellResult } from '../content/types';

const outputs = data as unknown as Record<string, { cells: CellResult[]; ms: number }>;

export function getNotebook(id: string) {
  const nb = outputs[id];
  if (!nb) throw new Error(`No verified output for ${id}. Run: npm run content`);
  return nb;
}

export const buildMeta = meta;
