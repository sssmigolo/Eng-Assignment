import {ArrowUpRight, Moon, Sun} from 'lucide-react';
import {GITHUB_PROFILE_URL} from '../data/portfolio';

export type ThemeMode = 'light' | 'dark';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Footer({theme, onToggleTheme}: FooterProps) {
  return (
    <footer className="bg-white dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 sm:flex-row sm:items-center lg:px-8">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Micglad <span aria-hidden="true">·</span> Computer Engineering, KNUST
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-[40px] items-center gap-2 border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-400"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Theme</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark Theme</span>
              </>
            )}
          </button>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 dark:text-zinc-100 dark:hover:text-red-500"
          >
            <span>github.com/sssmigolo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
