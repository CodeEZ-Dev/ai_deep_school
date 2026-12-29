import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { ErrorBoundary } from '../components/ErrorBoundary/ErrorBoundary';
import { HomePage } from '../pages/Home/HomePage';

const LearningPathsPage = lazy(() =>
  import('../pages/LearningPaths/LearningPathsPage').then((m) => ({ default: m.LearningPathsPage }))
);
const SyllabusPage = lazy(() =>
  import('../pages/Syllabus/SyllabusPage').then((m) => ({ default: m.SyllabusPage }))
);
const ModuleOverviewPage = lazy(() =>
  import('../pages/Module/ModuleOverviewPage').then((m) => ({ default: m.ModuleOverviewPage }))
);
const LessonPage = lazy(() =>
  import('../pages/Lesson/LessonPage').then((m) => ({ default: m.LessonPage }))
);
const ProjectsPage = lazy(() =>
  import('../pages/Projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const PracticePage = lazy(() =>
  import('../pages/Practice/PracticePage').then((m) => ({ default: m.PracticePage }))
);
const InterviewsPage = lazy(() =>
  import('../pages/Interviews/InterviewsPage').then((m) => ({ default: m.InterviewsPage }))
);
const DashboardPage = lazy(() =>
  import('../pages/Dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const GlossaryPage = lazy(() =>
  import('../pages/Glossary/GlossaryPage').then((m) => ({ default: m.GlossaryPage }))
);
const NewsPage = lazy(() =>
  import('../pages/News/NewsPage').then((m) => ({ default: m.NewsPage }))
);

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
      <div className="h-5 w-5 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
      <span>Loading lesson...</span>
    </div>
  </div>
);

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter basename={basename}>
      <MainLayout>
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/learning-paths/*" element={<LearningPathsPage />} />
              <Route path="/syllabus/*" element={<SyllabusPage />} />
              <Route path="/projects/*" element={<ProjectsPage />} />
              <Route path="/practice/*" element={<PracticePage />} />
              <Route path="/interviews/*" element={<InterviewsPage />} />
              <Route path="/glossary/*" element={<GlossaryPage />} />
              <Route path="/news/*" element={<NewsPage />} />
              <Route path="/dashboard/*" element={<DashboardPage />} />

              {/* Module overviews */}
              <Route path="/start-here" element={<ModuleOverviewPage moduleSlug="start-here" />} />
              <Route path="/start-here/" element={<ModuleOverviewPage moduleSlug="start-here" />} />
              <Route path="/python" element={<ModuleOverviewPage moduleSlug="python" />} />
              <Route path="/python/" element={<ModuleOverviewPage moduleSlug="python" />} />
              <Route path="/statistics" element={<ModuleOverviewPage moduleSlug="statistics" />} />
              <Route path="/statistics/" element={<ModuleOverviewPage moduleSlug="statistics" />} />
              <Route path="/machine-learning" element={<ModuleOverviewPage moduleSlug="machine-learning" />} />
              <Route path="/machine-learning/" element={<ModuleOverviewPage moduleSlug="machine-learning" />} />
              <Route path="/deep-learning" element={<ModuleOverviewPage moduleSlug="deep-learning" />} />
              <Route path="/deep-learning/" element={<ModuleOverviewPage moduleSlug="deep-learning" />} />
              <Route path="/nlp" element={<ModuleOverviewPage moduleSlug="nlp" />} />
              <Route path="/nlp/" element={<ModuleOverviewPage moduleSlug="nlp" />} />
              <Route path="/mlops" element={<ModuleOverviewPage moduleSlug="mlops" />} />
              <Route path="/mlops/" element={<ModuleOverviewPage moduleSlug="mlops" />} />
              <Route path="/rag" element={<ModuleOverviewPage moduleSlug="rag" />} />
              <Route path="/rag/" element={<ModuleOverviewPage moduleSlug="rag" />} />
              <Route path="/genai" element={<ModuleOverviewPage moduleSlug="genai" />} />
              <Route path="/genai/" element={<ModuleOverviewPage moduleSlug="genai" />} />
              <Route path="/agentic-ai" element={<ModuleOverviewPage moduleSlug="agentic-ai" />} />
              <Route path="/agentic-ai/" element={<ModuleOverviewPage moduleSlug="agentic-ai" />} />
              <Route path="/mcp" element={<ModuleOverviewPage moduleSlug="mcp" />} />
              <Route path="/mcp/" element={<ModuleOverviewPage moduleSlug="mcp" />} />
              <Route path="/llm-finetune" element={<ModuleOverviewPage moduleSlug="llm-finetune" />} />
              <Route path="/llm-finetune/" element={<ModuleOverviewPage moduleSlug="llm-finetune" />} />

              {/* Dynamic section & subtopic lesson routes */}
              <Route path="/:moduleSlug/:slug" element={<LessonPage />} />
              <Route path="/:moduleSlug/:slug/" element={<LessonPage />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </MainLayout>
    </BrowserRouter>
  );
};
