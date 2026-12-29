import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Footer } from '../components/Footer/Footer';
import { SearchModal } from '../components/Search/SearchModal';
import { getModuleBySlug } from '../data/syllabus';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Hide heavy footer inside the focused split-pane IDE lesson view
  const parts = location.pathname.split('/').filter(Boolean);
  const isLessonWorkspace = parts.length === 2 && !!getModuleBySlug(parts[0]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fb] dark:bg-[#0a0b14]">
      <Header
        onOpenSidebar={() => setSidebarOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <div className="flex flex-1 min-w-0">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1">{children}</div>
          {!isLessonWorkspace && <Footer />}
        </main>
      </div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
