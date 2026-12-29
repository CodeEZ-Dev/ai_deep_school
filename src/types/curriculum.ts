export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ModuleSlug =
  | 'start-here'
  | 'python'
  | 'statistics'
  | 'machine-learning'
  | 'mlops'
  | 'nlp'
  | 'deep-learning'
  | 'rag'
  | 'genai'
  | 'agentic-ai'
  | 'mcp'
  | 'llm-finetune';

export type DiagramKind =
  | 'python-execution'
  | 'python-memory'
  | 'python-functions'
  | 'python-modules'
  | 'python-file-io'
  | 'python-exception'
  | 'python-advanced'
  | 'python-pandas'
  | 'python-sqlite'
  | 'python-logging'
  | 'python-concurrency'
  | 'python-flask'
  | 'python-streamlit'
  | 'control-flow'
  | 'data-structures'
  | 'oop-hierarchy'
  | 'pipeline-flow'
  | 'stats-overview'
  | 'population-sample'
  | 'central-tendency'
  | 'spread-variance'
  | 'bessel-correction'
  | 'variable-types'
  | 'random-variable-map'
  | 'histogram-shape'
  | 'boxplot-quartiles'
  | 'correlation-scatter'
  | 'probability-scale'
  | 'probability-venn'
  | 'venn-disjoint'
  | 'probability-tree'
  | 'discrete-vs-continuous'
  | 'pmf-pdf-cdf'
  | 'bernoulli-dist'
  | 'binomial-dist'
  | 'poisson-dist'
  | 'uniform-dist'
  | 'distribution-normal'
  | 'standard-normal'
  | 'exponential-dist'
  | 'clt-diagram'
  | 'distribution-compare'
  | 'sampling-dist'
  | 'confidence-interval'
  | 'hypothesis-workflow'
  | 'hypothesis-test'
  | 'type-errors-matrix'
  | 't-distribution'
  | 'chi-square-dist'
  | 'anova-f-dist'
  | 'feature-engineering-flow'
  | 'feature-scaling-compare'
  | 'categorical-encoding'
  | 'missing-value-flow'
  | 'feature-selection-flow'
  | 'eda-workflow'
  | 'correlation-heatmap'
  | 'eda-chart-picker'
  | 'linear-regression'
  | 'gradient-descent'
  | 'sigmoid-curve'
  | 'bias-variance'
  | 'ml-overview'
  | 'ml-lifecycle'
  | 'regularization-l1-l2'
  | 'roc-auc-curve'
  | 'bayes-theorem'
  | 'knn-neighbors'
  | 'dendrogram'
  | 'dbscan-density'
  | 'silhouette-plot'
  | 'anomaly-detection'
  | 'decision-tree'
  | 'random-forest'
  | 'boosting-flow'
  | 'kmeans-clusters'
  | 'pca-projection'
  | 'svm-margin'
  | 'neural-network'
  | 'backprop-flow'
  | 'activation-functions'
  | 'cnn-convolution'
  | 'rnn-unrolled'
  | 'bidirectional-rnn'
  | 'lstm-gates'
  | 'encoder-decoder'
  | 'attention-qkv'
  | 'transformer-arch'
  | 'lora-adapter'
  | 'claude-code-arch'
  | 'interview-roleplay'
  | 'docker-vs-vm'
  | 'docker-build-flow'
  | 'git-branching'
  | 'mlops-lifecycle'
  | 'nlp-pipeline'
  | 'tfidf-bow'
  | 'word-embeddings'
  | 'genai-paradigm'
  | 'huggingface-flow'
  | 'prompt-engineering-flow'
  | 'open-source-llm'
  | 'pydantic-schema'
  | 'mcp-architecture'
  | 'bert-encoder'
  | 'knowledge-distillation'
  | 'vit-patches'
  | 'audio-llm-tts'
  | 'self-learn-roadmap'
  | 'vector-dot-product'
  | 'matrix-multiply'
  | 'matrix-transpose'
  | 'rag-architecture'
  | 'agent-workflow'
  | 'multi-agent'
  | 'tool-calling'
  | 'vector-search'
  | 'langgraph-flow'
  | 'agentic-rag'
  | 'gateway-guardrails'
  | 'deep-agents';

export interface FormulaItem {
  title: string;
  latex: string;
  purpose: string;
  variables: { symbol: string; meaning: string }[];
  workedExample: string;
  pythonSnippet: string;
  expectedResult: string;
  commonMistakes: string[];
}

export interface CodeExample {
  title: string;
  code: string;
  lineByLine: { line: string; explanation: string }[];
  expectedOutput: string;
  outputExplanation: string;
  requiresExternalPackages?: boolean;
  externalPackagesNote?: string;
  filename?: string;
  runnableInBrowser?: boolean;
  tests?: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  result: string;
}

export interface ComparisonItem {
  concept: string;
  thisTopic: string;
  relatedTopic: string;
  whenToPrefer: string;
}

export interface PracticeExercise {
  title: string;
  prompt: string;
  hint: string;
  solutionCode?: string;
  solutionExplanation: string;
}

export interface HomeworkTier {
  level: DifficultyLevel;
  tasks: {
    question: string;
    hint: string;
    answer: string;
  }[];
}

export interface FillBlankItem {
  sentence: string;
  answer: string;
  hint: string;
}

export interface MCQItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  tip: string;
}

export interface MiniProject {
  title: string;
  goal: string;
  steps: string[];
  deliverable: string;
}

/**
 * Full 28-point Mandatory Teaching Template for every lesson/subtopic.
 */
export interface LessonContent {
  slug: string;
  moduleSlug: ModuleSlug;
  sectionNumber: number;
  sectionSlug: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  keywords: string[];
  objectives: string[]; // 1. Learning objectives
  introduction: string; // 2. Beginner-friendly introduction
  simpleExplanation: string; // 3. Explanation in very simple English
  whyImportant: string; // 4. Why the concept is important
  whyBullets?: string[]; // Optional crisp bullet highlights ("Label: explanation")
  analogy: string; // 5. Real-world analogy
  realWorldApplications: string[]; // 6. Real-world application
  conceptualSteps: { title: string; detail: string }[]; // 7. Step-by-step conceptual explanation
  mathIntuition: string; // 8. Mathematical intuition
  formulas: FormulaItem[]; // 9 & 10. Formulas + symbol definitions
  workedExamples: WorkedExample[]; // 11. Numerical/conceptual worked examples
  hasCodeExample?: boolean; // False hides IDE/code screen on conceptual, setup & quiz lessons
  codeExample: CodeExample; // 12, 13, 14. Python implementation, line-by-line, expected output
  diagram: {
    kind: DiagramKind;
    title: string;
    caption: string;
  }; // 15. Visual representation
  advantages: string[]; // 16. Advantages
  disadvantages: string[]; // 17. Disadvantages and limitations
  whenToUse: string[]; // 18a. When to use
  whenNotToUse: string[]; // 18b. When not to use
  comparisons: ComparisonItem[]; // 19. Comparison with related concepts
  commonMistakes: { mistake: string; fix: string }[]; // 20. Common mistakes and troubleshooting
  bestPractices: string[]; // 21. Best practices
  exercises: PracticeExercise[]; // 22. Three hands-on practice exercises
  homework: HomeworkTier[]; // 23. Homework (Beginner, Intermediate, Advanced)
  fillInBlanks: FillBlankItem[]; // Additional assessment format
  miniProject?: MiniProject; // 24. Mini-project where appropriate
  mcqs: MCQItem[]; // 25. Five multiple-choice questions
  interviewQuestions: InterviewQuestion[]; // 26. Three interview questions
  summary: string[]; // 27. Summary and key takeaways
  // 28. Mark as completed is handled interactively in the UI & persisted in LocalStorage.
}

export interface SubtopicMeta {
  slug: string;
  title: string;
  shortDesc: string;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  keywords: string[];
  formulaNames?: string[];
  algorithms?: string[];
  language?: 'Python' | 'SQL' | 'Math' | 'YAML/Shell' | 'Conceptual';
  isExpandedCurriculum?: boolean;
}

export interface SyllabusSection {
  number: number; // 1..64
  slug: string;
  title: string;
  moduleSlug: ModuleSlug;
  description: string;
  isExpandedSection?: boolean;
  expandedNote?: string;
  subtopics: SubtopicMeta[];
}

export interface ModuleMeta {
  slug: ModuleSlug;
  number: number; // 1..6
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
  icon: string;
  difficultyRange: string;
  sections: SyllabusSection[];
}

export interface ProgressState {
  completedLessons: string[]; // "<moduleSlug>/<subtopicSlug>"
  visitedLessons: { key: string; visitedAt: number }[];
  quizScores: Record<string, { score: number; total: number; attempts: number; lastAttempt: number }>;
  completedHomework: string[]; // "<lessonKey>:<level>"
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  selectedPath: string;
  dailyGoal?: number;
  dailyLog?: Record<string, number>; // YYYY-MM-DD -> lessons completed that day
  bookmarks?: string[]; // saved-for-revision lesson keys
  lessonNotes?: Record<string, string>; // personal notes per lesson key
}

export interface ProjectItem {
  id: string;
  title: string;
  moduleSlug: ModuleSlug;
  difficulty: DifficultyLevel;
  duration: string;
  summary: string;
  skills: string[];
  stack: string[];
  architectureSteps: string[];
  relatedLessonPath: string;
}

export interface LearningPathItem {
  id: string;
  title: string;
  audience: string;
  duration: string;
  description: string;
  modules: ModuleSlug[];
  outcomes: string[];
  recommendedStart: string;
}
