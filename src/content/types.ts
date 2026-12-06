export type SlotId = 'q1' | 'q2' | 'q3' | 'q4';

/** A file id under content/py, e.g. "papers/may2024-q1". */
export type CodeId = string;

export interface WrittenPoint {
  heading: string;
  points: string[];
}

export interface Answer {
  /** e.g. "Q1(a)". Omitted when the question has one answer. */
  label?: string;
  marks: number;
  /** Lines of the question this answer covers, in the paper's words. */
  prompt: string[];
  /** A code listing shown with the prompt, as the paper prints it. */
  figure?: { caption: string; code: string };
  approach: string[];
  code?: CodeId;
  /** 1-based inclusive range of cells to show; earlier cells still run first. */
  cells?: [number, number];
  written?: WrittenPoint[];
  marking: [string, number][];
  traps: string[];
}

export interface Question {
  id: string;
  number: string;
  marks: number;
  title: string;
  /** Short words for the pattern table. */
  short: string;
  topics: TopicId[];
  /** The scenario text that sits above the parts. */
  stem: string[];
  answers: Answer[];
}

export interface Paper {
  id: string;
  label: string;
  sitting: string;
  date: string;
  time: string;
  submission: string;
  notebook: string;
  practice?: boolean;
  note?: string;
  questions: Question[];
}

export type TopicId =
  | 'basics'
  | 'control'
  | 'functions'
  | 'structures'
  | 'numpy'
  | 'stats'
  | 'pandas'
  | 'viz'
  | 'bigdata';

export interface Check {
  id: string;
  question: string;
  code?: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Topic {
  id: TopicId;
  title: string;
  syllabus: string;
  examUse: string;
  summary: string[];
  calls: [string, string][];
  example?: CodeId;
  written?: WrittenPoint[];
  traps: string[];
  checks: Check[];
}

export interface Exercise {
  id: string;
  number: string;
  title: string;
  prompt: string[];
  code?: CodeId;
  notes: string[];
  written?: WrittenPoint[];
  flow?: { title: string; steps: FlowStep[]; plantuml: string }[];
}

export interface FlowStep {
  kind: 'start' | 'io' | 'process' | 'decision' | 'end';
  text: string;
  yes?: string;
  no?: string;
}

export interface ExerciseSet {
  id: string;
  title: string;
  source: string;
  exercises: Exercise[];
}

export interface CellOutput {
  type: 'stdout' | 'stderr' | 'error' | 'text' | 'html' | 'image';
  data?: string;
  text?: string | null;
  src?: string;
}

export interface CellResult {
  code: string;
  outputs: CellOutput[];
}
