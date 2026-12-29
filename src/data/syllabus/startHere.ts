import type { ModuleMeta } from '../../types/curriculum';

export const START_HERE_MODULE: ModuleMeta = {
  slug: 'start-here',
  number: 0,
  title: 'Start Here: Zero to AI',
  shortTitle: 'Start Here',
  description:
    'No coding or math background? Start right here! Six short, plain-English lessons explaining AI, LLMs, how computers run code, reading errors calmly, choosing free tools, and building a realistic self-study plan.',
  accentColor: 'emerald',
  icon: 'Compass',
  difficultyRange: 'Absolute Beginner',
  sections: [
    {
      number: 1,
      slug: 'zero-to-ai-orientation',
      title: 'Zero to AI Orientation',
      moduleSlug: 'start-here',
      description: 'Friendly first-day roadmap before writing your first line of Python.',
      subtopics: [
        { slug: 'what-is-ai-ml-llm', title: 'What Are AI, ML, Data Science & LLMs?', shortDesc: 'Plain-English map of every buzzword with zero code or intimidating math.', difficulty: 'Beginner', readTimeMinutes: 6, keywords: ['AI', 'ML', 'Data Science', 'LLM', 'beginner'], language: 'Conceptual' },
        { slug: 'how-to-self-learn-ai', title: 'How to Self-Learn AI on This Site', shortDesc: 'A realistic 30–60 minute daily roadmap so you never get stuck or burn out.', difficulty: 'Beginner', readTimeMinutes: 5, keywords: ['study plan', 'roadmap', 'self-learning', 'habits'], language: 'Conceptual' },
        { slug: 'files-terminal-apis-json', title: 'Files, Terminal, APIs & JSON Basics', shortDesc: 'The four everyday software building blocks every AI learner meets on day one.', difficulty: 'Beginner', readTimeMinutes: 8, keywords: ['files', 'terminal', 'CLI', 'API', 'JSON'], language: 'Conceptual' },
        { slug: 'reading-python-errors', title: 'How to Read Error Messages Without Panic', shortDesc: 'Turn scary red tracebacks into helpful GPS directions in 30 seconds.', difficulty: 'Beginner', readTimeMinutes: 7, keywords: ['traceback', 'debugging', 'SyntaxError', 'NameError'], language: 'Python' },
        { slug: 'choosing-free-ai-tools', title: 'Choosing Free Tools: Browser vs Colab vs VS Code', shortDesc: 'When to stay in the browser, when to open Google Colab, and when to install VS Code.', difficulty: 'Beginner', readTimeMinutes: 6, keywords: ['Colab', 'VS Code', 'Anaconda', 'Jupyter'], language: 'Conceptual' },
        { slug: 'your-first-prediction', title: 'Your First AI Prediction (10 Lines of Python)', shortDesc: 'Build a tiny spam-word detector right in your browser — zero installs required!', difficulty: 'Beginner', readTimeMinutes: 8, keywords: ['first program', 'prediction', 'rule vs ML', 'Python'], language: 'Python' },
      ],
    },
  ],
};
