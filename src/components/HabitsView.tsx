import { useMemo, useState } from 'react';
import { BookCheck, Trash2 } from 'lucide-react';
import { AppView, HabitEntry, MethodId, MoodId } from '../types';
import { DishImage } from './DishImage';

interface HabitsViewProps {
  logs: HabitEntry[];
  todayDateLabel: string;
  onNavigate: (view: AppView) => void;
  onDeleteEntry: (id: string) => void;
}

export function HabitsView({
  logs,
  todayDateLabel,
  onNavigate,
  onDeleteEntry,
}: HabitsViewProps) {
  const [methodFilter, setMethodFilter] = useState<'전체' | MethodId>('전체');

  const stats = useMemo(() => {
    const totalCount = Math.max(logs.length + 4, logs.length);
    const homeCount = logs.filter((l) => l.method === '10분 자취요리').length + 2;
    const deliveryCount = logs.filter((l) => l.method === '배달·포장').length + 2;

    const moodCounts: Record<string, number> = {};
    logs.forEach((l) => {
      moodCounts[l.mood] = (moodCounts[l.mood] || 0) + 1;
    });
    let topMood: MoodId = '지침·피곤함';
    let maxMoodCount = 0;
    Object.entries(moodCounts).forEach(([mood, count]) => {
      if (count > maxMoodCount) {
        maxMoodCount = count;
        topMood = mood as MoodId;
      }
    });
    const topMoodPct = logs.length > 0 ? Math.round((maxMoodCount / logs.length) * 100) : 50;

    return {
      totalCount,
      homeCount,
      deliveryCount,
      topMood,
      topMoodPct,
    };
  }, [logs]);

  const filteredLogs = useMemo(() => {
    if (methodFilter === '전체') return logs;
    return logs.filter((item) => item.method === methodFilter);
  }, [logs, methodFilter]);

  const latestLog = logs[0];

  return (
    <main className="max-w-6xl mx-auto px-5 py-6 md:py-10 flex flex-col gap-8">
      {/* Editorial Header */}
      <section className="border-b border-border-hairline dark:border-dark-border-hairline pb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-ink-muted dark:text-dark-ink-muted mb-2 tabular-nums">
          <span className="font-mono">{todayDateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>자동 식습관 노트</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink dark:text-dark-ink text-balance break-keep">
          나의 식습관 리포트
        </h1>
        <p className="mt-2 text-base text-ink-muted dark:text-dark-ink-muted text-pretty break-keep">
          추천받은 날짜와 메뉴가 자동으로 기록되어 내 식사 패턴을 한눈에 볼 수 있어요.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left 5 Cols: Latest Auto-Note + Metrics */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {latestLog && (
            <section className="bezel-shell-active">
              <div className="bezel-plate p-5 flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-palette-coral text-ink shrink-0">
                  <BookCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-semibold text-accent dark:text-dark-accent block mb-1 tabular-nums">
                    {latestLog.isToday
                      ? `오늘 자동 메모 완료 · ${todayDateLabel}`
                      : `최근 자동 메모 · ${latestLog.dateLabel}`}
                  </span>
                  <p className="text-sm text-ink dark:text-dark-ink leading-relaxed break-keep">
                    <strong>{latestLog.dishName}</strong>이(가) {latestLog.mood} 기록에 자동 저장되었어요.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* 2-Column Summary Metrics */}
          <section className="grid grid-cols-2 gap-3.5 items-stretch">
            <article className="bezel-shell h-full">
              <div className="bezel-plate h-full p-5 flex flex-col justify-between gap-3">
                <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                  이번 주 추천 식사
                </span>
                <div>
                  <span className="font-mono text-2xl md:text-3xl font-bold text-ink dark:text-dark-ink tabular-nums">
                    {stats.totalCount}회
                  </span>
                  <p className="text-xs text-ink-muted dark:text-dark-ink-muted mt-1 tabular-nums">
                    자취요리 {stats.homeCount} · 배달 {stats.deliveryCount}
                  </p>
                </div>
              </div>
            </article>

            <article className="bezel-shell h-full">
              <div className="bezel-plate h-full p-5 flex flex-col justify-between gap-3">
                <span className="text-xs font-semibold text-ink-muted dark:text-dark-ink-muted">
                  가장 잦은 기분
                </span>
                <div>
                  <span className="text-base md:text-lg font-bold text-ink dark:text-dark-ink break-keep block">
                    {stats.topMood}
                  </span>
                  <p className="text-xs text-warm-tangerine dark:text-dark-warm-tangerine mt-1 tabular-nums font-medium">
                    {stats.topMoodPct}% · 따뜻한 한 그릇 선호
                  </p>
                </div>
              </div>
            </article>
          </section>
        </div>

        {/* Right 7 Cols: Timeline */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-ink dark:text-dark-ink">
              자동 식사 메모
            </h2>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline">
              {(['전체', '10분 자취요리', '배달·포장'] as const).map((tab) => {
                const active = methodFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setMethodFilter(tab)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-palette-amber text-ink shadow-xs'
                        : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink dark:hover:text-dark-ink'
                    }`}
                  >
                    {tab === '10분 자취요리' ? '자취요리' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <div className="rounded-2xl bg-surface-elevated dark:bg-dark-surface-elevated border border-border-hairline dark:border-dark-border-hairline p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-ink-muted dark:text-dark-ink-muted">
                해당 방식의 식사 기록이 아직 없어요.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('view-mood')}
                className="min-h-[44px] rounded-xl bg-gradient-to-r from-palette-tangerine to-palette-coral text-ink font-bold px-5 py-2.5 text-xs cursor-pointer"
              >
                오늘 메뉴 추천받기
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredLogs.map((entry) => (
                <article
                  key={entry.id}
                  className={entry.isToday ? 'bezel-shell-active' : 'bezel-shell'}
                >
                  <div className="bezel-plate p-4 flex items-center gap-4">
                    <DishImage
                      src={entry.dishImg}
                      alt={entry.dishName}
                      className="w-16 h-16 object-cover rounded-xl shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1 text-xs">
                        <span
                          className={`font-mono tabular-nums truncate ${
                            entry.isToday
                              ? 'text-accent dark:text-dark-accent font-semibold'
                              : 'text-ink-muted dark:text-dark-ink-muted'
                          }`}
                        >
                          {entry.dateLabel}
                        </span>
                        <span
                          className={`font-semibold whitespace-nowrap shrink-0 ${
                            entry.isToday
                              ? 'text-warm-tangerine dark:text-dark-warm-tangerine'
                              : 'text-ink-muted dark:text-dark-ink-muted'
                          }`}
                        >
                          {entry.mood}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-ink dark:text-dark-ink truncate">
                        {entry.dishName}
                      </h3>
                      <p className="text-xs text-ink-muted dark:text-dark-ink-muted truncate mt-0.5">
                        {entry.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`${entry.dishName} 기록 삭제`}
                      onClick={() => onDeleteEntry(entry.id)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-ink-subtle dark:text-dark-ink-subtle hover:text-accent dark:hover:text-dark-accent hover:bg-surface-soft dark:hover:bg-dark-surface-muted transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
