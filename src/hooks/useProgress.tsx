import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ProgressState } from '../types/curriculum';

const STORAGE_KEY = 'adsa_progress_v1';
const THEME_KEY = 'adsa_theme';

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  visitedLessons: [],
  quizScores: {},
  completedHomework: [],
  streakDays: 0,
  lastActiveDate: '',
  selectedPath: 'absolute-beginner',
  dailyGoal: 3,
  dailyLog: {},
};

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      visitedLessons: Array.isArray(parsed.visitedLessons) ? parsed.visitedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      completedHomework: Array.isArray(parsed.completedHomework) ? parsed.completedHomework : [],
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '',
      selectedPath: typeof parsed.selectedPath === 'string' ? parsed.selectedPath : 'absolute-beginner',
      dailyGoal: typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0 ? parsed.dailyGoal : 3,
      dailyLog: parsed.dailyLog && typeof parsed.dailyLog === 'object' ? parsed.dailyLog : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function touchStreak(prev: ProgressState): Pick<ProgressState, 'streakDays' | 'lastActiveDate'> {
  const today = getTodayISO();
  if (prev.lastActiveDate === today) {
    return { streakDays: Math.max(prev.streakDays, 1), lastActiveDate: today };
  }
  if (prev.lastActiveDate === getYesterdayISO()) {
    return { streakDays: prev.streakDays + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}

interface AcademyContextValue {
  progress: ProgressState;
  theme: 'light' | 'dark';
  todayCompleted: number;
  dailyGoal: number;
  toggleTheme: () => void;
  toggleLessonComplete: (lessonKey: string) => void;
  isLessonComplete: (lessonKey: string) => boolean;
  recordVisit: (lessonKey: string) => void;
  recordQuizScore: (lessonKey: string, score: number, total: number) => void;
  toggleHomeworkComplete: (lessonKey: string, level: string) => void;
  setSelectedPath: (pathId: string) => void;
  setDailyGoal: (goal: number) => void;
  resetProgress: () => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      // Default to sleek dark mode matching the reference UI/UX screens
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLessonComplete = useCallback((lessonKey: string) => {
    setProgress((prev) => {
      const today = getTodayISO();
      const exists = prev.completedLessons.includes(lessonKey);
      const completedLessons = exists
        ? prev.completedLessons.filter((k) => k !== lessonKey)
        : [...prev.completedLessons, lessonKey];
      const nextDailyLog = { ...(prev.dailyLog || {}) };
      if (exists) {
        nextDailyLog[today] = Math.max(0, (nextDailyLog[today] || 0) - 1);
      } else {
        nextDailyLog[today] = (nextDailyLog[today] || 0) + 1;
      }
      return {
        ...prev,
        completedLessons,
        dailyLog: nextDailyLog,
        ...(exists ? {} : touchStreak(prev)),
      };
    });
  }, []);

  const isLessonComplete = useCallback(
    (lessonKey: string) => progress.completedLessons.includes(lessonKey),
    [progress.completedLessons]
  );

  const recordVisit = useCallback((lessonKey: string) => {
    setProgress((prev) => {
      const filtered = prev.visitedLessons.filter((v) => v.key !== lessonKey);
      const visitedLessons = [{ key: lessonKey, visitedAt: Date.now() }, ...filtered].slice(0, 20);
      return {
        ...prev,
        visitedLessons,
        ...touchStreak(prev),
      };
    });
  }, []);

  const recordQuizScore = useCallback((lessonKey: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizScores[lessonKey];
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [lessonKey]: {
            score: Math.max(score, existing?.score ?? 0),
            total,
            attempts: (existing?.attempts ?? 0) + 1,
            lastAttempt: Date.now(),
          },
        },
        ...touchStreak(prev),
      };
    });
  }, []);

  const toggleHomeworkComplete = useCallback((lessonKey: string, level: string) => {
    const id = `${lessonKey}:${level}`;
    setProgress((prev) => {
      const exists = prev.completedHomework.includes(id);
      return {
        ...prev,
        completedHomework: exists
          ? prev.completedHomework.filter((h) => h !== id)
          : [...prev.completedHomework, id],
        ...(exists ? {} : touchStreak(prev)),
      };
    });
  }, []);

  const setSelectedPath = useCallback((pathId: string) => {
    setProgress((prev) => ({ ...prev, selectedPath: pathId }));
  }, []);

  const setDailyGoal = useCallback((goal: number) => {
    setProgress((prev) => ({ ...prev, dailyGoal: Math.max(1, Math.min(20, goal)) }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const todayCompleted = progress.dailyLog?.[getTodayISO()] ?? 0;
  const dailyGoal = progress.dailyGoal ?? 3;

  return (
    <AcademyContext.Provider
      value={{
        progress,
        theme,
        todayCompleted,
        dailyGoal,
        toggleTheme,
        toggleLessonComplete,
        isLessonComplete,
        recordVisit,
        recordQuizScore,
        toggleHomeworkComplete,
        setSelectedPath,
        setDailyGoal,
        resetProgress,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used inside AcademyProvider');
  return ctx;
}
