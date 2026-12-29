import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/Home/HomePage';
import { LearningPathsPage } from '../pages/LearningPaths/LearningPathsPage';
import { SyllabusPage } from '../pages/Syllabus/SyllabusPage';
import { ModuleOverviewPage } from '../pages/Module/ModuleOverviewPage';
import { LessonPage } from '../pages/Lesson/LessonPage';
import { ProjectsPage } from '../pages/Projects/ProjectsPage';
import { PracticePage } from '../pages/Practice/PracticePage';
import { InterviewsPage } from '../pages/Interviews/InterviewsPage';
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { GlossaryPage } from '../pages/Glossary/GlossaryPage';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter basename={basename}>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learning-paths/*" element={<LearningPathsPage />} />
          <Route path="/syllabus/*" element={<SyllabusPage />} />
          <Route path="/projects/*" element={<ProjectsPage />} />
          <Route path="/practice/*" element={<PracticePage />} />
          <Route path="/interviews/*" element={<InterviewsPage />} />
          <Route path="/glossary/*" element={<GlossaryPage />} />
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
      </MainLayout>
    </BrowserRouter>
  );
};
