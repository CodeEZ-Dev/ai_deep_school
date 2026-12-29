# CLAUDE.md

This file provides complete, authoritative guidance for working on **AI Deep School** (`ai-deep-school`) — a static, client-side interactive educational platform teaching Python, Mathematics, Statistics, Machine Learning, MLOps, NLP, Deep Learning, RAG, GenAI & LLMOps, Agentic AI & LangGraph, MCP, and LLM Fine-Tuning with Hugging Face.

- **Brand Name:** AI Deep School
- **Tagline:** Understand AI. Build the Future. *(and curriculum motto: Learn. Practise. Build. Master.)*
- **Deployment Target:** Static SPA on GitHub Pages via GitHub Actions (no backend required)

---

## 1. Quick Commands

```bash
npm install               # Install dependencies
npm run dev               # Start Vite dev server (default http://localhost:5173)
npm run verify:content    # Run scripts/verify-content.ts (strict curriculum & template checks)
npm run typecheck         # Run tsc --noEmit
npm run build             # Type-check project references (tsc -b) + Vite production build
npm run preview           # Preview built dist/ locally
```

**Always run before finishing any curriculum, UI, or refactor task:**
```bash
npm run verify:content && npm run typecheck && npm run build
```

---

## 2. Tech Stack

- **UI & Build:** React 18, TypeScript, Vite 6, Tailwind CSS 3, React Router 6
- **Icons & Visuals:** Lucide React, Recharts, custom responsive SVG diagrams
- **Math:** KaTeX (`FormulaBlock`)
- **In-Browser Python:** Pyodide v0.26.4 (lazy-loaded from jsDelivr inside `src/utils/pyodideRunner.ts`)
- **Persistence:** Browser `localStorage` (`src/hooks/useProgress.tsx`) — zero auth/backend
- **Hosting:** GitHub Pages + `.github/workflows/deploy.yml` + `public/404.html` SPA fallback + `index.html` redirect restore script

---

## 3. Current Curriculum Totals (Single Source of Truth: `src/data/syllabus.ts`)

- **12 Modules** · **132 Contiguous Sections (`1..132`)** · **945 Lessons**
- **6 Learning Paths** (`src/data/learningPaths.ts`)
- **AI Glossary:** 65 plain-English terms (`/glossary/`, `src/data/glossary.ts`)
- **Code Playground Split:** Shown on `234` hands-on lessons (with optional auto-graded `tests?: string` assertions); cleanly hidden (`hasCodeExample: false`) on `711` conceptual, installation/setup, quiz, and role-play lessons.

| # | Module Slug | Sections | Count | Lessons | Source File |
| - | :--- | :--- | - | - | :--- |
| M0 | `start-here` | `1` | 1 | 6 | `src/data/syllabus/startHere.ts` |
| M1 | `python` | `2..20` | 19 | 116 | `src/data/syllabus/python.ts` |
| M2 | `statistics` | `21..27` | 7 | 67 | `src/data/syllabus/stats.ts` *(includes Math Foundations Bridge)* |
| M3 | `machine-learning` | `28..47` | 20 | 135 | `src/data/syllabus/ml.ts` |
| M4 | `mlops` | `48..52` | 5 | 59 | `src/data/syllabus/mlops.ts` |
| M5 | `nlp` | `53` | 1 | 21 | `src/data/syllabus/nlp.ts` |
| M6 | `deep-learning` | `54..66` | 13 | 125 | `src/data/syllabus/dl.ts` |
| M7 | `rag` | `67..72` | 6 | 18 | `src/data/syllabus/rag.ts` |
| M8 | `genai` | `73..89` | 17 | 81 | `src/data/syllabus/genai.ts` |
| M9 | `agentic-ai` | `90..111` | 22 | 124 | `src/data/syllabus/agenticAi.ts` |
| M10 | `mcp` | `112..117` | 6 | 20 | `src/data/syllabus/mcp.ts` |
| M11 | `llm-finetune` | `118..132` | 15 | 173 | `src/data/syllabus/llmFinetune.ts` |

*(Expanded collapsed syllabus sections are preserved and marked with `isExpandedSection` / `isExpandedCurriculum`: Python §12 Advanced Python, Statistics §22 Probability Distributions, §23 Inferential Statistics. Deduplicated: Udemy housekeeping intros, `Course Introduction`/`Course Materials`, and 27 cross-module duplicate topics were removed previously.)*

---

## 4. Repository Structure

```text
/
├── index.html                        # Meta tags, title ("AI Deep School"), dark-mode boot script, GH Pages SPA redirect restore
├── public/
│   ├── 404.html                      # GH Pages deep-link SPA fallback
│   ├── favicon/favicon.svg
│   └── images/ai-deep-school-logo.png  # Combined logo + title (2000×666 RGBA PNG)
├── .github/workflows/deploy.yml      # Automated GitHub Pages build & deploy
├── scripts/verify-content.ts         # Integrity checker (sections 1..131, unique keys, 28-pt template, no boilerplate/fallbacks)
├── src/
│   ├── main.tsx / App.tsx / vite-env.d.ts
│   ├── styles/index.css              # Midnight Indigo design tokens, `.card`, `.card-hover`, `.btn-primary`, `.pill-tab`, KaTeX dark mode
│   ├── types/curriculum.ts           # ModuleSlug, DiagramKind, LessonContent, ProgressState, etc.
│   ├── hooks/useProgress.tsx         # LocalStorage context: completion, streaks, dailyGoal, quiz scores, homework, theme
│   ├── utils/pyodideRunner.ts        # Lazy client-side Python executor + .py downloader
│   ├── routes/AppRouter.tsx          # All static + module + dynamic /:moduleSlug/:slug routes
│   ├── layouts/MainLayout.tsx        # Header (76px) + Sidebar (sticky top-[76px]) + Main + Footer + SearchModal (⌘K)
│   ├── components/
│   │   ├── Header/Header.tsx         # h-[76px] sticky navbar, h-[66px] logo image, global search trigger, theme toggle
│   │   ├── Sidebar/Sidebar.tsx       # Platform nav, Tools/Labs nav, Streak widget, Today's Goal, searchable lesson tree
│   │   ├── Footer/Footer.tsx         # Logo, Core Tracks (all 11 modules), Practice & Career, dynamic copyright
│   │   ├── Search/SearchModal.tsx    # ⌘K global search across titles, keywords, formulas, algorithms
│   │   ├── CodeEditor/CodeEditor.tsx # Pyodide runner (syncs editor state via useEffect on example.code changes)
│   │   ├── FormulaBlock/FormulaBlock.tsx
│   │   ├── LessonCard/LessonCard.tsx
│   │   ├── ProgressBar/ProgressBar.tsx
│   │   ├── ProgressRing/ProgressRing.tsx
│   │   ├── Homework/Homework.tsx     # 3-tier homework (Beginner/Intermediate/Advanced) with hidden answers
│   │   ├── Quiz/Quiz.tsx             # 5-MCQ quiz + fill-in-the-blanks with score persistence
│   │   ├── StudyCompanion/StudyCompanion.tsx
│   │   └── VisualDiagram/
│   │       ├── VisualDiagram.tsx     # Central switch mapping all DiagramKind values
│   │       ├── StatsDiagrams.tsx     # 35 mathematically exact Recharts/SVG visuals for §20–§25
│   │       ├── PythonMLDiagrams.tsx  # Python, ML, SVM, PCA, ROC-AUC, Tree, Regularization, DBSCAN, etc.
│   │       └── AIDiagrams.tsx        # Docker vs VM, Git graph, NLP, DL, LoRA, GenAI, MCP, BERT, KD, ViT, Audio LLM
│   ├── pages/
│   │   ├── Home/HomePage.tsx         # Hero ("Understand AI. Build the Future."), KPI/activity, module cards, 6 Learning Paths
│   │   ├── Dashboard/DashboardPage.tsx
│   │   ├── LearningPaths/LearningPathsPage.tsx  # 6 tracks with live completion progress bars & clickable module badges
│   │   ├── Syllabus/SyllabusPage.tsx
│   │   ├── Module/ModuleOverviewPage.tsx        # ModuleOverviewPage + SectionOverviewPage
│   │   ├── Lesson/LessonPage.tsx     # Horizontal stepper (sticky top-[76px]), Split-IDE toggle, 28-pt template
│   │   ├── Projects/ProjectsPage.tsx
│   │   ├── Practice/PracticePage.tsx
│   │   └── Interviews/InterviewsPage.tsx
│   └── data/
│       ├── syllabus.ts               # Aggregates MODULES, ALL_SECTIONS, ALL_LESSONS, MODULE_ACCENT_STYLES
│       ├── learningPaths.ts          # 6 curated roadmaps covering all 11 modules
│       ├── projects.ts               # 15 portfolio capstone projects
│       ├── syllabus/*.ts             # One file per module (11 files)
│       └── lessons/
│           ├── registry.ts           # getLessonContent(), pickDiagram(), pickFormulas(), resolveCodeExample(), NO_CODE_SLUGS
│           ├── lessonHelpers.ts      # defineLesson() helper
│           ├── formulaLibrary.ts     # Shared KaTeX formulas + worked examples + Python verification snippets
│           ├── topicDefinitions.ts   # Curated plain-English definitions & "Why it matters" bullets
│           ├── topicCodeExamples.ts  # Curated unique code examples keyed by "<moduleSlug>/<subtopicSlug>"
│           └── *Core.ts              # Bespoke flagship lessons (pythonCore, statsCore, mlCore, aiCore, ragCore, genaiCore, agenticCore, mcpCore, llmFinetuneCore)
```

---

## 5. Design System & UI Conventions

- **Theme:** Midnight Indigo dark mode default (`#0a0b14` / `#131528`), Electric Violet accent (`#6340f5` / `#7453ff`), Emerald success (`#10b981`), full Light Mode toggle persisted in `localStorage`.
- **Logo Handling:** `public/images/ai-deep-school-logo.png` (`2000×666`) has dark navy typography, so it is wrapped in `dark:bg-white` pill backing in both `Header.tsx` (`h-14 sm:h-[66px]` inside `h-[76px]`) and `Footer.tsx` (`h-11`). Reference via `${import.meta.env.BASE_URL}images/ai-deep-school-logo.png` so GitHub Pages base paths never break.
- **Sticky Offsets:** Header height is **`76px`**. Any top-sticky child (`Sidebar.tsx` aside, `LessonPage.tsx` stepper bar) **must** use `top-[76px]` (and sidebar height `h-[calc(100vh-76px)]`).
- **No `§` Section Symbols in UI:** Never display `§28 Regularization` or `"in Section N (...)"` boilerplate in visible UI text, breadcrumbs, badges, or lesson intros. Show clean section titles only (e.g., `Regularization`).
- **Tailwind CSS Note:** Do not use custom `hover:shadow-glow` inside `@apply` in `src/styles/index.css`; keep explicit CSS `:hover` `box-shadow` declarations to avoid PostCSS cache errors.

---

## 6. Hard Architectural & Content Invariants (Enforced by `scripts/verify-content.ts`)

1. **Contiguous section numbers `1..132`:** Every section across `MODULES` must be ordered sequentially without gaps or duplicates.
2. **Unique lesson keys:** Every `<moduleSlug>/<subtopicSlug>` route must be globally unique.
3. **28-point Mandatory Lesson Template:** Every resolved `LessonContent` must include non-empty title/objectives/intro/simpleExplanation, **3** exercises, **3** homework tiers (`Beginner`, `Intermediate`, `Advanced`), **5** MCQs, and **3** interview questions.
4. **No boilerplate prose:** `introduction` and `simpleExplanation` must never match `/in Section \d+/i`.
5. **No fake/generic fallback code:** Never emit placeholder snippets (`key_concepts = `, `class Config:`). If a lesson is conceptual, installation/setup, quiz, role-play, or benchmarking without a real tailored script, set `hasCodeExample: false` (or add slug to `NO_CODE_SLUGS` in `registry.ts`) so the IDE pane stays cleanly hidden.
6. **Honest Pyodide execution:** Code needing external packages (`transformers`, `peft`, `langchain`, `langgraph`, `mcp`, `torch`, etc.) must set `requiresExternalPackages: true` with accurate local install/run instructions (`externalPackagesNote`). Never fake browser execution output.
7. **Component state reset on route changes:** `LessonPage` stays mounted across dynamic `/:moduleSlug/:slug` route changes — always pass `key={ref.key}` to `CodeEditor`, `Homework`, `Quiz`, and `StudyCompanion` (and `CodeEditor` also resets state on `example.code` changes via `useEffect`).
8. **Topic-matched Visual Architectures:** Never let unrelated modules fall through to `mlops-lifecycle` or `pipeline-flow`. Every lesson must resolve to an accurate, domain-specific `DiagramKind` inside `VisualDiagram.tsx` (`StatsDiagrams.tsx`, `PythonMLDiagrams.tsx`, or `AIDiagrams.tsx`).

---

## 7. Checklist: Adding a New Module or Section

1. Add slug to `ModuleSlug` in `src/types/curriculum.ts`.
2. Create `src/data/syllabus/<module>.ts` with contiguous section numbers following the last existing section.
3. Export and register in `src/data/syllabus.ts` (`MODULES` and `MODULE_ACCENT_STYLES`).
4. Add bespoke lessons (if any) in `src/data/lessons/<module>Core.ts` and spread into `BESPOKE_LESSONS` in `src/data/lessons/registry.ts`.
5. Update `pickDiagram()`, `NO_CODE_SLUGS`, and `getModuleAnalogy()` in `src/data/lessons/registry.ts`.
6. Register any new `DiagramKind` in `src/types/curriculum.ts`, build component in `src/components/VisualDiagram/`, and handle it in `VisualDiagram.tsx`.
7. Add `<Route>` entries in `src/routes/AppRouter.tsx` (with and without trailing slash).
8. Add nav links in `src/components/Sidebar/Sidebar.tsx`, **Core Tracks** in `src/components/Footer/Footer.tsx`, banner styles in `src/pages/Home/HomePage.tsx`, filter/questions in `src/pages/Interviews/InterviewsPage.tsx`, and relevant tracks in `src/data/learningPaths.ts`.
9. Update expected section count in `scripts/verify-content.ts`.
10. Run `npm run verify:content && npm run typecheck && npm run build`.

---

## 8. GitHub Pages Deployment Notes

- `vite.config.ts` configures `base` for GitHub Pages compatibility; always prefix `public/` asset URLs with `import.meta.env.BASE_URL`.
- `public/404.html` handles deep-link refreshes by redirecting to `index.html` with the path encoded in the query string, which `index.html`'s inline script restores before React Router boots.
- `.github/workflows/deploy.yml` runs the production build and deploys `dist/` automatically on push.
- Bundle note: Rollup prints a benign chunk-size warning (`>500 kB`) on the main data bundle containing all 947 lessons; this does not break runtime or deployment.
