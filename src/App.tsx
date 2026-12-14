/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Home } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { HabitsView } from './components/HabitsView';
import { MoodSelectView } from './components/MoodSelectView';
import { PreferencesSheet } from './components/PreferencesSheet';
import { ResultsView } from './components/ResultsView';
import { StoresView } from './components/StoresView';
import { TopNav } from './components/TopNav';
import {
  DEFAULT_PREFERENCES,
  INITIAL_HABIT_LOGS,
  MEALS_CATALOG,
  selectRecommendedMeals,
} from './data/moodMealData';
import {
  AppView,
  BudgetId,
  ExcludeReason,
  HabitEntry,
  MealItem,
  MethodId,
  MoodId,
  NeighborhoodId,
  UserPreferences,
} from './types';

const STORAGE_HABITS_KEY = 'moodmeal_habit_logs_v1';
const STORAGE_PREFS_KEY = 'moodmeal_preferences_v1';

function getKoreanTimeLabel(): string {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const period = h < 11 ? '아침' : h < 16 ? '점심' : h < 21 ? '저녁' : '야식';
  return `${period} ${String(h).padStart(2, '0')}:${m}`;
}

function getKoreanDateLabel(): string {
  const now = new Date();
  return `${now.getMonth() + 1}월 ${now.getDate()}일`;
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('view-mood');
  const [selectedMood, setSelectedMood] = useState<MoodId>('지침·피곤함');
  const [selectedMethod, setSelectedMethod] = useState<MethodId>('10분 자취요리');
  const [selectedBudget, setSelectedBudget] = useState<BudgetId>('1만원 이하');
  const [exclusions, setExclusions] = useState<ExcludeReason[]>([]);
  const [rotationOffset, setRotationOffset] = useState<number>(0);

  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PREFS_KEY);
      if (saved) return { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) };
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PREFERENCES;
  });

  const [habitLogs, setHabitLogs] = useState<HabitEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HABITS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_HABIT_LOGS;
  });

  const [selectedMeal, setSelectedMeal] = useState<MealItem>(MEALS_CATALOG[0]);
  const [isPrefsOpen, setIsPrefsOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const timeLabel = useMemo(() => getKoreanTimeLabel(), []);
  const todayDateLabel = useMemo(() => getKoreanDateLabel(), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
    if (preferences.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HABITS_KEY, JSON.stringify(habitLogs));
    } catch {
      // Ignore storage errors
    }
  }, [habitLogs]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const recommendedMeals = useMemo(
    () =>
      selectRecommendedMeals({
        mood: selectedMood,
        method: selectedMethod,
        budget: selectedBudget,
        exclusions,
        preferences,
        rotationOffset,
      }),
    [selectedMood, selectedMethod, selectedBudget, exclusions, preferences, rotationOffset]
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3600);
  };

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logMealToHabits = (meal: MealItem, methodOverride?: MethodId) => {
    const activeMethod = methodOverride ?? selectedMethod;
    const entry: HabitEntry = {
      id: `log-${Date.now()}`,
      dishName: meal.name,
      dishImg: meal.img,
      mood: selectedMood,
      method: activeMethod,
      dateLabel: `${todayDateLabel} (오늘) · 방금`,
      summary: `${activeMethod} · 자동 메모 완료`,
      isToday: true,
      timestamp: Date.now(),
    };

    setHabitLogs((prev) => {
      const filtered = prev.filter((item) => !(item.isToday && item.dishName === meal.name));
      return [entry, ...filtered];
    });
  };

  const handleRecommend = () => {
    setRotationOffset(0);
    const freshTop = selectRecommendedMeals({
      mood: selectedMood,
      method: selectedMethod,
      budget: selectedBudget,
      exclusions,
      preferences,
      rotationOffset: 0,
    })[0];
    if (freshTop) {
      logMealToHabits(freshTop);
    }
    navigateTo('view-results');
  };

  const handleRefreshRecommendations = () => {
    setRotationOffset((prev) => prev + 1);
    showToast('제외 조건과 취향을 반영해 새로운 3종을 추천했어요');
  };

  const handleToggleExclusion = (reason: ExcludeReason) => {
    setExclusions((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleSelectMealForStores = (meal: MealItem) => {
    setSelectedMeal(meal);
    const effectiveMethod = exclusions.includes('배달로 바꿀래요')
      ? '배달·포장'
      : selectedMethod;
    logMealToHabits(meal, effectiveMethod);
    navigateTo('view-stores');
  };

  const handleCompleteStoreAction = (actionLabel: string) => {
    showToast(`${actionLabel} 완료 · 오늘 식습관 노트에 저장됨`);
  };

  const handleChangeNeighborhood = (neighborhood: NeighborhoodId) => {
    setPreferences((prev) => ({ ...prev, neighborhood }));
    showToast(`${neighborhood} 주변 600m 매장으로 업데이트했어요`);
  };

  const handleDeleteHabitEntry = (id: string) => {
    setHabitLogs((prev) => prev.filter((entry) => entry.id !== id));
    showToast('선택한 식사 메모를 삭제했어요');
  };

  const showBottomNav = currentView === 'view-mood' || currentView === 'view-habits';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-canvas dark:bg-dark-canvas text-ink dark:text-dark-ink flex flex-col justify-between transition-colors duration-200">
        <div className="flex-1 flex flex-col">
          <TopNav
            currentView={currentView}
            onNavigate={navigateTo}
            onOpenPreferences={() => setIsPrefsOpen(true)}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              {currentView === 'view-mood' && (
                <MoodSelectView
                  selectedMood={selectedMood}
                  selectedMethod={selectedMethod}
                  selectedBudget={selectedBudget}
                  preferences={preferences}
                  timeLabel={timeLabel}
                  onSelectMood={setSelectedMood}
                  onSelectMethod={setSelectedMethod}
                  onSelectBudget={setSelectedBudget}
                  onRecommend={handleRecommend}
                  onOpenPreferences={() => setIsPrefsOpen(true)}
                />
              )}

              {currentView === 'view-results' && (
                <ResultsView
                  selectedMood={selectedMood}
                  selectedMethod={selectedMethod}
                  selectedBudget={selectedBudget}
                  recommendedMeals={recommendedMeals}
                  exclusions={exclusions}
                  onToggleExclusion={handleToggleExclusion}
                  onRefresh={handleRefreshRecommendations}
                  onSelectMeal={handleSelectMealForStores}
                  onBack={() => navigateTo('view-mood')}
                />
              )}

              {currentView === 'view-stores' && (
                <StoresView
                  selectedMeal={selectedMeal}
                  neighborhood={preferences.neighborhood}
                  onChangeNeighborhood={handleChangeNeighborhood}
                  onCompleteStoreAction={(label) => handleCompleteStoreAction(label)}
                  onBack={() => navigateTo('view-results')}
                />
              )}

              {currentView === 'view-habits' && (
                <HabitsView
                  logs={habitLogs}
                  todayDateLabel={todayDateLabel}
                  onNavigate={navigateTo}
                  onDeleteEntry={handleDeleteHabitEntry}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Toast Banner */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-40 w-[calc(100%-40px)] max-w-sm rounded-2xl bg-ink dark:bg-palette-cream text-canvas dark:text-ink px-4 py-3 flex items-center justify-between gap-3 shadow-lg"
            >
              <span className="text-xs font-medium break-keep">{toastMsg}</span>
              {currentView !== 'view-habits' && (
                <button
                  type="button"
                  onClick={() => {
                    setToastMsg(null);
                    navigateTo('view-habits');
                  }}
                  className="text-xs font-bold text-palette-amber dark:text-accent whitespace-nowrap shrink-0 cursor-pointer hover:underline"
                >
                  기록 보기
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Bottom Navigation Bar (Visible on Home & Habits) */}
        {showBottomNav && (
          <nav
            aria-label="하단 내비게이션"
            className="md:hidden sticky bottom-0 z-30 w-full h-16 bg-canvas/95 dark:bg-dark-canvas/95 backdrop-blur-md border-t border-border-hairline dark:border-dark-border-hairline px-2 grid grid-cols-2 items-center"
          >
            <button
              type="button"
              onClick={() => navigateTo('view-mood')}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                currentView === 'view-mood'
                  ? 'text-accent dark:text-dark-accent font-semibold'
                  : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink'
              }`}
            >
              <Home className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px]">홈</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('view-habits')}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                currentView === 'view-habits'
                  ? 'text-accent dark:text-dark-accent font-semibold'
                  : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink'
              }`}
            >
              <Bookmark className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px]">식습관 노트</span>
            </button>
          </nav>
        )}

        <PreferencesSheet
          isOpen={isPrefsOpen}
          preferences={preferences}
          onClose={() => {
            setIsPrefsOpen(false);
            showToast(
              `${[...preferences.appliances, ...preferences.excludedIngredients].join(' · ') || '맞춤'} 설정이 적용 중이에요`
            );
          }}
          onUpdate={setPreferences}
        />
      </div>
    </MotionConfig>
  );
}
