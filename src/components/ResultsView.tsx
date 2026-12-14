import { ArrowLeft, MapPin, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { EXCLUDE_REASONS, MOOD_OPTIONS } from '../data/moodMealData';
import { BudgetId, ExcludeReason, MealItem, MethodId, MoodId } from '../types';
import { DishImage } from './DishImage';

interface ResultsViewProps {
  selectedMood: MoodId;
  selectedMethod: MethodId;
  selectedBudget: BudgetId;
  recommendedMeals: MealItem[];
  exclusions: ExcludeReason[];
  onToggleExclusion: (reason: ExcludeReason) => void;
  onRefresh: () => void;
  onSelectMeal: (meal: MealItem) => void;
  onBack: () => void;
}

export function ResultsView({
  selectedMood,
  selectedMethod,
  selectedBudget,
  recommendedMeals,
  exclusions,
  onToggleExclusion,
  onRefresh,
  onSelectMeal,
  onBack,
}: ResultsViewProps) {
  const moodObj = MOOD_OPTIONS.find((m) => m.id === selectedMood) ?? MOOD_OPTIONS[0];
  const topMeal = recommendedMeals[0];
  const secondaryMeals = recommendedMeals.slice(1, 3);

  const effectiveMethod = exclusions.includes('배달로 바꿀래요')
    ? '배달·포장'
    : selectedMethod;

  return (
    <main className="max-w-6xl mx-auto px-5 py-6 md:py-10 flex flex-col gap-7">
      {/* Contextual Sub-header */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-surface-soft dark:bg-dark-surface-soft hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>기분 다시 고르기</span>
        </button>

        <button
          type="button"
          onClick={onRefresh}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-surface-elevated dark:bg-dark-surface-elevated hover:bg-surface-soft dark:hover:bg-dark-surface-soft text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <RefreshCw className="w-4 h-4 text-accent dark:text-dark-accent" aria-hidden="true" />
          <span>다시 추천</span>
        </button>
      </div>

      {/* Editorial Headline & Unboxed Metadata */}
      <section className="flex flex-col gap-2 border-b border-border-hairline dark:border-dark-border-hairline pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted dark:text-dark-ink-muted">
          <span
            style={{ backgroundColor: moodObj.swatchHex }}
            className="inline-block w-2.5 h-2.5 rounded-xs shrink-0"
            aria-hidden="true"
          />
          <span className="font-semibold text-ink dark:text-dark-ink">{selectedMood}</span>
          <span aria-hidden="true">·</span>
          <span>{effectiveMethod}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{selectedBudget}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink dark:text-dark-ink text-balance break-keep">
          {moodObj.headline}
        </h1>
      </section>

      {/* Asymmetric 12-Col Bento Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Featured #1 Meal */}
        {topMeal && (
          <article className="lg:col-span-6 bezel-shell-active h-full">
            <div className="bezel-plate h-full p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-xl">
                  <DishImage
                    src={topMeal.img}
                    alt={topMeal.name}
                    className="w-full h-56 md:h-64 object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end p-4">
                    <span className="text-xs font-semibold text-white/95 tracking-wide">
                      01 · 오늘 기분 1순위 추천
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted dark:text-dark-ink-muted mb-1 tabular-nums">
                      <span className="font-semibold text-warm-tangerine dark:text-dark-warm-tangerine">
                        {topMeal.categoryTag}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{topMeal.prepLabel}</span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-ink dark:text-dark-ink break-keep">
                      {topMeal.name}
                    </h2>
                  </div>
                  <span className="font-mono text-base font-semibold text-ink dark:text-dark-ink tabular-nums shrink-0 pt-1">
                    {topMeal.price}
                  </span>
                </div>

                <p className="text-sm text-ink-muted dark:text-dark-ink-muted leading-relaxed break-keep">
                  {topMeal.reason}
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectMeal(topMeal)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-palette-tangerine to-palette-coral hover:brightness-105 text-ink font-bold px-5 py-3 text-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">이 메뉴로 먹기 (주변 가게 찾기)</span>
              </motion.button>
            </div>
          </article>
        )}

        {/* Secondary 2 Meals + Re-recommend Control */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            {secondaryMeals.map((meal, idx) => (
              <article key={meal.id} className="bezel-shell">
                <div className="bezel-plate p-4 grid grid-cols-12 gap-4 items-center">
                  <DishImage
                    src={meal.img}
                    alt={meal.name}
                    className="col-span-4 w-full h-28 object-cover rounded-xl"
                  />
                  <div className="col-span-8 flex flex-col justify-between gap-2 min-w-0">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-ink-muted dark:text-dark-ink-muted mb-0.5">
                        <span className="font-mono tabular-nums truncate">
                          0{idx + 2} · {meal.prepLabel}
                        </span>
                        <span className="font-mono font-semibold text-ink dark:text-dark-ink tabular-nums shrink-0">
                          {meal.price}
                        </span>
                      </div>
                      <h2 className="text-base md:text-lg font-bold text-ink dark:text-dark-ink truncate">
                        {meal.name}
                      </h2>
                      <p className="text-sm text-ink-muted dark:text-dark-ink-muted line-clamp-2 mt-0.5 break-keep">
                        {meal.shortDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-xs font-medium text-warm-gold dark:text-dark-warm-gold truncate">
                        {meal.categoryTag}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectMeal(meal)}
                        className="min-h-[40px] rounded-xl bg-palette-cream dark:bg-dark-surface-muted hover:bg-palette-amber dark:hover:bg-dark-accent text-ink dark:text-dark-ink dark:hover:text-dark-accent-on px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        선택하기
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Exclusion Filter + Re-recommend Panel */}
          <section className="rounded-2xl bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline p-5 flex flex-col gap-3.5">
            <div>
              <h3 className="text-base font-bold text-ink dark:text-dark-ink">
                마음에 드는 메뉴가 없나요?
              </h3>
              <p className="text-xs text-ink-muted dark:text-dark-ink-muted mt-0.5 break-keep">
                제외할 이유를 고르면 취향에 맞춰 바로 다시 골라드릴게요.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="제외 이유 선택">
              {EXCLUDE_REASONS.map((reason) => {
                const active = exclusions.includes(reason);
                return (
                  <button
                    key={reason}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleExclusion(reason)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                      active
                        ? 'bg-palette-amber text-ink border-ink/20'
                        : 'bg-surface-elevated dark:bg-dark-surface-elevated text-ink-muted dark:text-dark-ink-muted border-border-hairline dark:border-dark-border-hairline hover:text-ink dark:hover:text-dark-ink'
                    }`}
                  >
                    {reason}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onRefresh}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-surface-elevated dark:bg-dark-surface-elevated hover:bg-palette-cream/60 dark:hover:bg-dark-surface-muted text-ink dark:text-dark-ink border border-border-strong dark:border-dark-border-strong px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
            >
              <RefreshCw className="w-4 h-4 text-accent dark:text-dark-accent" aria-hidden="true" />
              <span className="whitespace-nowrap">새로운 3종 다시 추천받기</span>
            </button>
          </section>
        </div>
      </section>
    </main>
  );
}
