import { SlidersHorizontal } from 'lucide-react';
import { AppView } from '../types';

interface TopNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenPreferences: () => void;
}

export function TopNav({ currentView, onNavigate, onOpenPreferences }: TopNavProps) {
  const isHomeActive =
    currentView === 'view-mood' ||
    currentView === 'view-results' ||
    currentView === 'view-stores';

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-canvas/85 dark:bg-dark-canvas/85 border-b border-border-hairline dark:border-dark-border-hairline">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('view-mood')}
          className="font-display text-xl font-bold tracking-tight text-ink dark:text-dark-ink whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          MoodMeal
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-ink-muted dark:text-dark-ink-muted"
        >
          <button
            type="button"
            onClick={() => onNavigate('view-mood')}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
              isHomeActive
                ? 'text-ink dark:text-dark-ink underline underline-offset-8 decoration-2 decoration-palette-coral'
                : 'hover:text-ink dark:hover:text-dark-ink'
            }`}
          >
            오늘의 메뉴
          </button>
          <button
            type="button"
            onClick={() => onNavigate('view-habits')}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
              currentView === 'view-habits'
                ? 'text-ink dark:text-dark-ink underline underline-offset-8 decoration-2 decoration-palette-coral'
                : 'hover:text-ink dark:hover:text-dark-ink'
            }`}
          >
            식습관 노트
          </button>
        </nav>

        {/* Zone 3: Single Primary Header Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            aria-label="자취 환경 및 맞춤 설정"
            onClick={onOpenPreferences}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-surface-soft dark:bg-dark-surface-soft hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <SlidersHorizontal className="w-4 h-4 text-accent dark:text-dark-accent" aria-hidden="true" />
            <span>자취 설정</span>
          </button>
        </div>
      </div>
    </header>
  );
}
