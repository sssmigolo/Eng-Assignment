/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {ContactPage} from './components/ContactPage';
import {EducationPage} from './components/EducationPage';
import {Footer, type ThemeMode} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {ProjectsPage} from './components/ProjectsPage';
import {TopBar} from './components/TopBar';
import type {PageId} from './data/portfolio';

const VALID_PAGES: PageId[] = ['home', 'projects', 'education', 'contact'];
const THEME_STORAGE_KEY = 'micglad-theme';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'light';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({top: 0});
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 selection:bg-red-600 selection:text-white dark:bg-zinc-950 dark:text-zinc-50">
      <TopBar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {currentPage === 'home' ? <HeroSection onNavigate={handleNavigate} /> : null}
        {currentPage === 'projects' ? <ProjectsPage /> : null}
        {currentPage === 'education' ? <EducationPage /> : null}
        {currentPage === 'contact' ? <ContactPage /> : null}
      </main>
      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
