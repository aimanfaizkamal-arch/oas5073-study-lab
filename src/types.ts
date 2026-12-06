export type RouteView = 'overview' | 'papers' | 'exercises' | 'topics' | 'labs' | 'reference' | 'mock';

export type TopicId =
  | 'big-data'
  | 'pipelines-tuples'
  | 'numpy-arrays'
  | 'descriptive-stats'
  | 'pandas-dataframes'
  | 'matplotlib-viz';

export type LabId = 'pipeline' | 'stats-viz' | 'pandas-query' | 'retail-tuples';

export interface MarkingItem {
  criterion: string;
  marks: number;
}

export interface QuestionPart {
  id: string;
  label: string;
  marks: number;
  prompt: string;
  bulletPoints?: string[];
  figureTitle?: string;
  figureCode?: string;
  hint: string;
  explanation: string[];
  pythonCode?: string;
  consoleOutput?: string;
  writtenAnswer?: { heading: string; points: string[] }[];
  traps: string[];
  markingScheme: MarkingItem[];
  labLink?: LabId;
}

export interface ExamQuestion {
  id: string;
  number: string;
  title: string;
  totalMarks: number;
  topics: TopicId[];
  stem: string;
  stemBullets?: string[];
  figureTitle?: string;
  figureCode?: string;
  parts: QuestionPart[];
  relatedLab?: LabId;
}

export interface ExamPaper {
  id: string;
  semester: string;
  shortLabel: string;
  examDate: string;
  duration: string;
  formatNote: string;
  submissionNote: string;
  totalMarks: number;
  questions: ExamQuestion[];
}

export interface CheckQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeComparison {
  title: string;
  wrongCode: string;
  wrongNote: string;
  rightCode: string;
  rightNote: string;
}

export interface TopicLesson {
  id: TopicId;
  order: number;
  title: string;
  shortTitle: string;
  summary: string;
  plainWords: string;
  keyConcepts: { term: string; syntax: string; detail: string }[];
  workedExampleTitle: string;
  workedExampleCode: string;
  workedExampleOutput: string;
  comparisons: CodeComparison[];
  checks: CheckQuestion[];
  relatedLab?: LabId;
}

export interface CheatSheetItem {
  id: string;
  category: 'Python core' | 'NumPy' | 'Statistics' | 'Pandas' | 'Matplotlib';
  name: string;
  syntax: string;
  purpose: string;
  examNote: string;
  topicId: TopicId;
}

export interface MethodDecision {
  id: string;
  scenario: string;
  recommended: string;
  code: string;
  why: string;
  pitfall: string;
  topicId: TopicId;
}

export interface ExamTrap {
  id: string;
  title: string;
  whereSeen: string;
  mistake: string;
  correctApproach: string;
  topicId: TopicId;
}

export interface MockQuestion {
  id: string;
  number: string;
  title: string;
  marks: number;
  topic: TopicId;
  prompt: string;
  tasks: string[];
  starterData?: string;
  modelCode: string;
  modelOutput: string;
  rubric: MarkingItem[];
}

export interface LecturerExercise {
  id: string;
  number: string;
  title: string;
  topic: TopicId;
  prompt: string;
  starterCode?: string;
  hint: string;
  explanation: string[];
  pythonCode?: string;
  consoleOutput?: string;
  writtenPoints?: { heading: string; points: string[] }[];
  traps: string[];
}

export interface LecturerExerciseSet {
  id: string;
  title: string;
  shortLabel: string;
  sourceNote: string;
  description: string;
  exercises: LecturerExercise[];
}

export interface StudyState {
  masteredQuestions: string[];
  completedTopics: string[];
  workingDrafts: Record<string, string>;
  topicNotes: Record<string, string>;
  checkAnswers: Record<string, number>;
  mockWorking: Record<string, string>;
  mockMarks: Record<string, number>;
  mockSubmitted: boolean;
  mockRemainingSeconds: number;
  mockDurationSeconds: number;
  lastVisited: {
    route: RouteView;
    label: string;
    hash: string;
  } | null;
}
