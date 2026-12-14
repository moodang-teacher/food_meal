import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Bike,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  CookingPot,
  Flame,
  Moon,
  Sparkles,
  Store,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { Swiper as SwiperType } from 'swiper';
import { A11y, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { BUDGET_OPTIONS, METHOD_OPTIONS, MOOD_OPTIONS } from '../data/moodMealData';
import {
  BudgetId,
  MethodIconKey,
  MethodId,
  MoodIconKey,
  MoodId,
  UserPreferences,
} from '../types';

interface MoodSelectViewProps {
  selectedMood: MoodId;
  selectedMethod: MethodId;
  selectedBudget: BudgetId;
  preferences: UserPreferences;
  timeLabel: string;
  onSelectMood: (mood: MoodId) => void;
  onSelectMethod: (method: MethodId) => void;
  onSelectBudget: (budget: BudgetId) => void;
  onRecommend: () => void;
  onOpenPreferences: () => void;
}

function renderMoodIcon(icon: MoodIconKey, className: string) {
  switch (icon) {
    case 'moon':
      return <Moon className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'cloud-rain':
      return <CloudRain className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

function renderMethodIcon(icon: MethodIconKey, className: string) {
  switch (icon) {
    case 'cooking-pot':
      return <CookingPot className={className} aria-hidden="true" />;
    case 'bike':
      return <Bike className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
  }
}

export function MoodSelectView({
  selectedMood,
  selectedMethod,
  selectedBudget,
  preferences,
  timeLabel,
  onSelectMood,
  onSelectMethod,
  onSelectBudget,
  onRecommend,
  onOpenPreferences,
}: MoodSelectViewProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const skipSlideSyncRef = useRef(false);

  const activeIndex = Math.max(
    0,
    MOOD_OPTIONS.findIndex((m) => m.id === selectedMood)
  );
  const activeMoodObj = MOOD_OPTIONS[activeIndex] ?? MOOD_OPTIONS[0];

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (swiper.activeIndex !== activeIndex) {
      skipSlideSyncRef.current = true;
      swiper.slideTo(activeIndex);
    }
  }, [activeIndex]);

  const handleCardSelect = (moodId: MoodId, idx: number) => {
    skipSlideSyncRef.current = true;
    onSelectMood(moodId);
    swiperRef.current?.slideTo(idx);
  };

  const handleSlideChange = (swiper: SwiperType) => {
    if (skipSlideSyncRef.current) {
      skipSlideSyncRef.current = false;
      return;
    }
    const nextMood = MOOD_OPTIONS[swiper.activeIndex];
    if (nextMood && nextMood.id !== selectedMood) {
      onSelectMood(nextMood.id);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-5 py-6 md:py-10 flex flex-col gap-8">
      {/* Editorial Hero Header */}
      <section className="border-b border-border-hairline dark:border-dark-border-hairline pb-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted dark:text-dark-ink-muted mb-2 tabular-nums">
            <span className="font-mono">{timeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{preferences.neighborhood} 자취방</span>
            <span aria-hidden="true">·</span>
            <span>오늘의 무드 큐레이션</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink dark:text-dark-ink text-balance break-keep leading-tight">
            오늘 기분이 어때요?
          </h1>
          <p className="mt-2 text-base text-ink-muted dark:text-dark-ink-muted text-pretty break-keep">
            카드를 옆으로 넘겨 지금 기분을 고르면 딱 맞는 메뉴 3가지를 골라드릴게요.
          </p>
        </div>
      </section>

      {/* Main 12-column Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left 7 Cols: Horizontal Swiper (1.5 slides visible) */}
        <section
          aria-label="오늘의 기분 선택"
          className="lg:col-span-7 min-w-0 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
            <div className="flex items-center gap-2">
              <span>01. 오늘의 기분</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink dark:text-dark-ink">{activeMoodObj.swatchLabel}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-mono tabular-nums mr-1">
                {activeIndex + 1} / {MOOD_OPTIONS.length}
              </span>
              <button
                type="button"
                aria-label="이전 기분"
                disabled={activeIndex === 0}
                onClick={() => handleCardSelect(MOOD_OPTIONS[Math.max(0, activeIndex - 1)].id, Math.max(0, activeIndex - 1))}
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline text-ink dark:text-dark-ink disabled:opacity-35 hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="다음 기분"
                disabled={activeIndex === MOOD_OPTIONS.length - 1}
                onClick={() =>
                  handleCardSelect(
                    MOOD_OPTIONS[Math.min(MOOD_OPTIONS.length - 1, activeIndex + 1)].id,
                    Math.min(MOOD_OPTIONS.length - 1, activeIndex + 1)
                  )
                }
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline text-ink dark:text-dark-ink disabled:opacity-35 hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="w-full min-w-0 flex-1 flex flex-col justify-center">
            <Swiper
              modules={[A11y, Keyboard]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={handleSlideChange}
              initialSlide={activeIndex}
              slidesPerView={1.5}
              spaceBetween={14}
              grabCursor={true}
              keyboard={{ enabled: true }}
              className="w-full !py-1"
            >
              {MOOD_OPTIONS.map((mood, idx) => {
                const isSelected = selectedMood === mood.id;
                return (
                  <SwiperSlide key={mood.id} className="!h-auto">
                    <motion.button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleCardSelect(mood.id, idx)}
                      whileTap={{ scale: 0.985 }}
                      className={`relative overflow-hidden w-full h-full text-left rounded-2xl ${mood.cardGradient} min-h-[212px] md:min-h-[246px] p-5 md:p-6 flex flex-col justify-between gap-6 text-white transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isSelected
                          ? 'shadow-lg opacity-100'
                          : 'opacity-80 hover:opacity-95 shadow-sm'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent"
                      />

                      <div className="relative flex items-start justify-start w-full">
                        <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 ring-1 ring-white/35 text-white shrink-0 shadow-sm">
                          {renderMoodIcon(mood.icon, 'w-9 h-9 stroke-[2.2] text-white')}
                        </span>
                      </div>

                      <div className="relative">
                        <span className="font-mono text-xs text-white/85 block mb-1 tabular-nums">
                          0{idx + 1}
                        </span>
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-1.5 break-keep drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                          {mood.label}
                        </h2>
                        <p className="text-sm text-white/95 leading-relaxed break-keep drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                          {mood.subtitle}
                        </p>
                      </div>
                    </motion.button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </section>

        {/* Right 5 Cols: Filters + Constraints + Dominant Primary CTA */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
            <span>02. 해결 방식과 예산</span>
            <span>맞춤 조건</span>
          </div>

          <div className="bezel-shell flex-1">
            <div className="bezel-plate h-full p-5 md:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                {/* Method Segmented Selector */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                    해결 방식
                  </span>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2 p-1.5 rounded-2xl bg-surface-soft dark:bg-dark-surface-soft"
                    role="group"
                    aria-label="해결 방식"
                  >
                    {METHOD_OPTIONS.map((method) => {
                      const isSelected = selectedMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectMethod(method.id)}
                          className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                            isSelected
                              ? 'bg-palette-amber text-ink shadow-xs'
                              : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink dark:hover:text-dark-ink hover:bg-surface-elevated/60 dark:hover:bg-dark-surface-muted'
                          }`}
                        >
                          {renderMethodIcon(method.icon, 'w-4 h-4 shrink-0')}
                          <span>{method.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Segmented Selector */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                    예산대
                  </span>
                  <div
                    className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-surface-soft dark:bg-dark-surface-soft"
                    role="group"
                    aria-label="예산대"
                  >
                    {BUDGET_OPTIONS.map((budget) => {
                      const isSelected = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectBudget(budget)}
                          className={`min-h-[44px] inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold tabular-nums transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                            isSelected
                              ? 'bg-palette-cream text-ink shadow-xs'
                              : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink dark:hover:text-dark-ink hover:bg-surface-elevated/60 dark:hover:bg-dark-surface-muted'
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Kitchen Setup Line */}
                <div className="pt-2 border-t border-border-hairline dark:border-dark-border-hairline flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="text-ink-subtle dark:text-dark-ink-subtle block mb-0.5">
                      적용 중인 자취 환경
                    </span>
                    <span className="font-medium text-ink dark:text-dark-ink truncate block">
                      {[...preferences.appliances, ...preferences.excludedIngredients].join(' · ') ||
                        '기본 자취 환경 적용 중'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenPreferences}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-soft dark:bg-dark-surface-soft text-accent dark:text-dark-accent font-semibold whitespace-nowrap shrink-0 hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted transition-colors cursor-pointer"
                  >
                    변경
                  </button>
                </div>
              </div>

              {/* Dominant Primary CTA */}
              <motion.button
                type="button"
                onClick={onRecommend}
                whileTap={{ scale: 0.985 }}
                className="w-full min-h-[52px] inline-flex items-center justify-between rounded-2xl bg-gradient-to-r from-palette-tangerine to-palette-coral hover:brightness-105 text-ink font-bold px-5 py-3.5 shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className="text-sm md:text-base whitespace-nowrap truncate">
                  {selectedMood} 맞춤 메뉴 추천받기
                </span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-ink/10 shrink-0">
                  <ArrowRight className="w-4 h-4 text-ink" aria-hidden="true" />
                </span>
              </motion.button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
