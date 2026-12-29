import type {
  LessonContent,
  ModuleSlug,
  DifficultyLevel,
  DiagramKind,
  FormulaItem,
  CodeExample,
  WorkedExample,
  ComparisonItem,
  PracticeExercise,
  HomeworkTier,
  FillBlankItem,
  MCQItem,
  InterviewQuestion,
  MiniProject,
} from '../../types/curriculum';

export interface BespokeLessonInput {
  slug: string;
  moduleSlug: ModuleSlug;
  sectionNumber: number;
  sectionSlug: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  keywords: string[];
  objectives: string[];
  introduction: string;
  simpleExplanation: string;
  whyImportant: string;
  whyBullets?: string[];
  analogy: string;
  realWorldApplications: string[];
  conceptualSteps: { title: string; detail: string }[];
  mathIntuition: string;
  formulas?: FormulaItem[];
  workedExamples: WorkedExample[];
  hasCodeExample?: boolean;
  codeExample: CodeExample;
  diagram: { kind: DiagramKind; title: string; caption: string };
  advantages: string[];
  disadvantages: string[];
  whenToUse: string[];
  whenNotToUse: string[];
  comparisons: ComparisonItem[];
  commonMistakes: { mistake: string; fix: string }[];
  bestPractices: string[];
  exercises: PracticeExercise[];
  homework: HomeworkTier[];
  fillInBlanks: FillBlankItem[];
  miniProject?: MiniProject;
  mcqs: MCQItem[];
  interviewQuestions: InterviewQuestion[];
  summary: string[];
}

export function defineLesson(input: BespokeLessonInput): LessonContent {
  return {
    ...input,
    formulas: input.formulas ?? [],
  };
}
