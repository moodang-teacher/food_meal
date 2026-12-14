import { Ban, CheckCircle2, Circle, Moon, Plus, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ALLERGEN_OPTIONS,
  APPLIANCE_OPTIONS,
  NEIGHBORHOOD_OPTIONS,
} from '../data/moodMealData';
import { NeighborhoodId, UserPreferences } from '../types';

interface PreferencesSheetProps {
  isOpen: boolean;
  preferences: UserPreferences;
  onClose: () => void;
  onUpdate: (next: UserPreferences) => void;
}

export function PreferencesSheet({
  isOpen,
  preferences,
  onClose,
  onUpdate,
}: PreferencesSheetProps) {
  const toggleAppliance = (appliance: string) => {
    const exists = preferences.appliances.includes(appliance);
    const nextAppliances = exists
      ? preferences.appliances.filter((a) => a !== appliance)
      : [...preferences.appliances, appliance];
    onUpdate({ ...preferences, appliances: nextAppliances });
  };

  const toggleExcluded = (item: string) => {
    const exists = preferences.excludedIngredients.includes(item);
    const nextExcluded = exists
      ? preferences.excludedIngredients.filter((e) => e !== item)
      : [...preferences.excludedIngredients, item];
    onUpdate({ ...preferences, excludedIngredients: nextExcluded });
  };

  const setNeighborhood = (neighborhood: NeighborhoodId) => {
    onUpdate({ ...preferences, neighborhood });
  };

  const toggleDarkMode = () => {
    onUpdate({ ...preferences, darkMode: !preferences.darkMode });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preferences-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-t-3xl md:rounded-3xl bg-surface-elevated dark:bg-dark-surface-elevated text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline shadow-xl p-6 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-border-strong dark:bg-dark-border-strong rounded-full mx-auto md:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="preferences-title" className="text-xl font-bold text-ink dark:text-dark-ink">
                  자취 환경 및 맞춤 설정
                </h2>
                <p className="text-xs text-ink-muted dark:text-dark-ink-muted mt-1 break-keep">
                  가진 조리도구와 제외할 식재료를 추천에 즉시 반영해요.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="설정 닫기"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-surface-soft dark:bg-dark-surface-soft text-ink dark:text-dark-ink hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Appliances */}
            <section className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                보유 조리 도구
              </span>
              <div className="flex flex-wrap gap-2">
                {APPLIANCE_OPTIONS.map((item) => {
                  const active = preferences.appliances.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAppliance(item)}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-palette-amber text-ink border-ink/20'
                          : 'bg-surface-soft dark:bg-dark-surface-soft text-ink dark:text-dark-ink border-border-hairline dark:border-dark-border-hairline'
                      }`}
                    >
                      {active ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Circle className="w-4 h-4 text-ink-subtle dark:text-dark-ink-subtle" aria-hidden="true" />
                      )}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Dietary Exclusions */}
            <section className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                알레르기 및 식성 제외
              </span>
              <div className="flex flex-wrap gap-2">
                {ALLERGEN_OPTIONS.map((item) => {
                  const active = preferences.excludedIngredients.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExcluded(item)}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-palette-coral text-ink border-ink/20'
                          : 'bg-surface-soft dark:bg-dark-surface-soft text-ink dark:text-dark-ink border-border-hairline dark:border-dark-border-hairline'
                      }`}
                    >
                      {active ? (
                        <Ban className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4 text-ink-subtle dark:text-dark-ink-subtle" aria-hidden="true" />
                      )}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Neighborhood */}
            <section className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                내 동네 (주변 가게 기준)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {NEIGHBORHOOD_OPTIONS.map((area) => {
                  const active = preferences.neighborhood === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setNeighborhood(area)}
                      className={`min-h-[44px] inline-flex items-center justify-center rounded-xl px-3 py-2 border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-palette-cream text-ink border-ink/25'
                          : 'bg-surface-soft dark:bg-dark-surface-soft text-ink dark:text-dark-ink border-border-hairline dark:border-dark-border-hairline'
                      }`}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Dark mode switch */}
            <section className="flex items-center justify-between rounded-2xl bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline p-4">
              <div className="flex items-center gap-3">
                {preferences.darkMode ? (
                  <Moon className="w-5 h-5 text-palette-amber shrink-0" aria-hidden="true" />
                ) : (
                  <Sun className="w-5 h-5 text-warm-tangerine shrink-0" aria-hidden="true" />
                )}
                <div>
                  <span className="text-sm font-bold text-ink dark:text-dark-ink block">
                    야간 다크 테마
                  </span>
                  <span className="text-xs text-ink-muted dark:text-dark-ink-muted">
                    늦은 밤 눈이 편한 어두운 화면
                  </span>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={preferences.darkMode}
                onClick={toggleDarkMode}
                className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  preferences.darkMode
                    ? 'bg-palette-amber text-ink border-ink/20'
                    : 'bg-surface-elevated dark:bg-dark-surface-elevated text-ink dark:text-dark-ink border-border-hairline dark:border-dark-border-hairline'
                }`}
              >
                {preferences.darkMode ? '켜짐' : '꺼짐'}
              </button>
            </section>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-palette-tangerine to-palette-coral hover:brightness-105 text-ink font-bold px-6 py-3 text-sm transition-all cursor-pointer"
            >
              설정 적용하기
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
