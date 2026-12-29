# AI Deep School

**Tagline:** Learn. Practise. Build. Master.

A free, static, interactive educational platform teaching **Python, Mathematics, Statistics, Machine Learning, MLOps, Natural Language Processing, Deep Learning, Transformers, and AI-Assisted Development** from absolute beginner to advanced level.

## Features

- **All 115 Syllabus Sections & 760 Lessons** organized into 10 progressive modules (Python, Statistics & Math, Machine Learning, MLOps, NLP, Deep Learning, RAG, GenAI & LLMOps, Agentic AI & LangGraph, and MCP) with unique clean URLs (`/python/variables/`, `/statistics/mean-median-mode/`, `/machine-learning/simple-linear-regression/`, `/deep-learning/scaled-dot-product-attention/`, `/mcp/mcp-introduction/`, etc.).
- **Expanded Collapsed Sections**:
  - §12 Advanced Python (Iterators, Generators, Decorators, Comprehensions, Context Managers, Type Hints, Dataclasses & functools)
  - §22 Probability Distributions (PMF/PDF/CDF, Bernoulli, Binomial, Poisson, Uniform, Normal, Standard Normal, Exponential, Central Limit Theorem)
  - §23 Inferential Statistics (Sampling Distributions, Confidence Intervals, Hypothesis Testing, H₀/H₁, P-values, Significance Levels, Type I/II Errors, Z-test, T-test, Chi-Square, ANOVA)
- **28-Point Mandatory Teaching Template** on every single lesson: objectives, plain-English intro, analogy, real-world apps, step-by-step concepts, interactive visual diagrams, KaTeX math formulas, worked examples, Python playground, pros/cons, comparisons, mistakes & best practices, 3 exercises, 3-tier homework (with hidden hints & solutions), fill-in-the-blanks, 5 MCQs, 3 interview questions, summary, and completion toggle.
- **In-Browser Python Playground (Pyodide)** — edit and execute Python code directly in your browser (with honest local VS Code fallback & `.py` download for Docker, Git, Flask, TensorFlow, PyTorch, and cloud scripts).
- **Interactive Diagrams & Charts** powered by Recharts and SVG.
- **Global Search (`Cmd/Ctrl + K`)** across lesson titles, keywords, formulas, algorithms, and languages.
- **LocalStorage Progress Dashboard** tracking completion %, module progress, quiz scores, homework tiers, learning streak, active path, and recently visited lessons — zero registration required.
- **Dark & Light Themes**, responsive mobile-first design, accessible contrast, and keyboard navigation.

## Tech Stack

React 18 · TypeScript · Vite 6 · Tailwind CSS 3 · React Router 6 · Lucide React · Recharts · KaTeX · Pyodide · GitHub Pages & GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run verify:content   # Validates all 64 sections, unique routes, & 28-point template
npm run typecheck        # Strict TypeScript check
npm run build            # Builds dist/ ready for static hosting
npm run preview          # Previews production build locally
```

## GitHub Pages Deployment

1. Push this repository to GitHub (default branch `main`).
2. Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Pushing to `main` triggers `.github/workflows/deploy.yml`, which sets `VITE_BASE_PATH=/<repo-name>/`, runs `npm run verify:content`, builds `dist/`, and deploys automatically.
4. Deep lesson URLs (e.g., refreshing `/machine-learning/simple-linear-regression/`) are handled via `public/404.html` and the restore script in `index.html`.
   - For custom domains (`https://your-domain.com/`), set `VITE_BASE_PATH: /` in the workflow and change `pathSegmentsToKeep` in `public/404.html` to `0`.

## Project Structure

```
src/
  components/   Header, Sidebar, Footer, LessonCard, CodeEditor, FormulaBlock, Quiz, Homework, ProgressBar, Search, VisualDiagram
  pages/        Home, LearningPaths, Syllabus, Module, Lesson, Projects, Practice, Interviews, Dashboard
  data/         syllabus.ts, syllabus/*, learningPaths.ts, projects.ts, lessons/*
  hooks/        useProgress.tsx
  layouts/      MainLayout.tsx
  routes/       AppRouter.tsx
  styles/       index.css
  types/        curriculum.ts
  utils/        pyodideRunner.ts
public/
  404.html      GitHub Pages SPA deep-route fallback
  favicon/      favicon.svg
scripts/
  verify-content.ts
.github/workflows/
  deploy.yml
```

## License

MIT — see [LICENSE](./LICENSE).
