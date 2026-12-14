import { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  LocateFixed,
  Navigation,
  Star,
  X,
} from 'lucide-react';
import { NEIGHBORHOOD_OPTIONS, STORES_BY_NEIGHBORHOOD } from '../data/moodMealData';
import { MealItem, NeighborhoodId, StoreItem } from '../types';
import { DishImage } from './DishImage';

interface StoresViewProps {
  selectedMeal: MealItem;
  neighborhood: NeighborhoodId;
  onChangeNeighborhood: (area: NeighborhoodId) => void;
  onCompleteStoreAction: (actionLabel: string, storeName: string) => void;
  onBack: () => void;
}

export function StoresView({
  selectedMeal,
  neighborhood,
  onChangeNeighborhood,
  onCompleteStoreAction,
  onBack,
}: StoresViewProps) {
  const stores = STORES_BY_NEIGHBORHOOD[neighborhood] ?? STORES_BY_NEIGHBORHOOD['연남동'];
  const [activeStoreId, setActiveStoreId] = useState<string>(stores[0].id);
  const [directionsStore, setDirectionsStore] = useState<StoreItem | null>(null);

  const activeStore = stores.find((s) => s.id === activeStoreId) ?? stores[0];

  const handleCycleNeighborhood = () => {
    const idx = NEIGHBORHOOD_OPTIONS.indexOf(neighborhood);
    const next = NEIGHBORHOOD_OPTIONS[(idx + 1) % NEIGHBORHOOD_OPTIONS.length];
    onChangeNeighborhood(next);
    const nextStores = STORES_BY_NEIGHBORHOOD[next];
    if (nextStores.length > 0) {
      setActiveStoreId(nextStores[0].id);
      setDirectionsStore(null);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-5 py-6 md:py-10 flex flex-col gap-6">
      {/* Contextual Sub-header */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-surface-soft dark:bg-dark-surface-soft hover:bg-palette-cream/70 dark:hover:bg-dark-surface-muted text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>추천 결과로</span>
        </button>

        <button
          type="button"
          onClick={handleCycleNeighborhood}
          title="클릭하여 동네 변경"
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-surface-elevated dark:bg-dark-surface-elevated hover:bg-surface-soft dark:hover:bg-dark-surface-soft text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <LocateFixed className="w-4 h-4 text-accent dark:text-dark-accent" aria-hidden="true" />
          <span>{neighborhood}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Cols: Selected Dish + Warm Vector Map + Walking Route */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <section className="bezel-shell">
            <div className="bezel-plate p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <DishImage
                  src={selectedMeal.img}
                  alt={selectedMeal.name}
                  className="w-12 h-12 object-cover rounded-xl shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-warm-tangerine dark:text-dark-warm-tangerine block">
                    선택한 메뉴
                  </span>
                  <h1 className="text-base font-bold text-ink dark:text-dark-ink truncate">
                    {selectedMeal.name}
                  </h1>
                </div>
              </div>
              <span className="font-mono text-xs text-ink-muted dark:text-dark-ink-muted tabular-nums whitespace-nowrap shrink-0 pr-1">
                반경 600m
              </span>
            </div>
          </section>

          {/* Interactive Warm Vector Map */}
          <section
            aria-label="주변 매장 지도"
            className="relative rounded-2xl bg-surface-soft dark:bg-dark-surface-soft border border-border-hairline dark:border-dark-border-hairline overflow-hidden h-56 md:h-64"
          >
            <svg viewBox="0 0 350 176" className="w-full h-full" fill="none" aria-hidden="true">
              <rect
                width="350"
                height="176"
                className="fill-surface-soft dark:fill-dark-surface-soft"
              />
              <path
                d="M0 54 H350 M0 124 H350 M88 0 V176 M228 0 V176"
                className="stroke-canvas dark:stroke-dark-surface-muted"
                strokeWidth="10"
              />
              <path
                d="M145 0 L185 176"
                className="stroke-canvas dark:stroke-dark-surface-muted"
                strokeWidth="6"
              />
              <circle
                cx="170"
                cy="92"
                r="56"
                fill="#FFA259"
                fillOpacity="0.14"
                stroke="#FF7E7E"
                strokeOpacity="0.55"
                strokeDasharray="4 4"
              />
              <circle cx="170" cy="92" r="7" fill="#FF7E7E" stroke="#241916" strokeWidth="2" />
            </svg>

            {stores.map((store) => {
              const isPinActive = activeStore.id === store.id;
              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => {
                    setActiveStoreId(store.id);
                    setDirectionsStore(null);
                  }}
                  style={store.pinPosition}
                  className={`absolute min-h-[34px] inline-flex items-center gap-1 rounded-xl px-3 py-1.5 shadow-sm text-xs font-semibold transition-transform duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-accent ${
                    isPinActive
                      ? 'bg-palette-coral text-ink scale-105 z-10 ring-2 ring-ink/15'
                      : 'bg-surface-elevated dark:bg-dark-surface-elevated text-ink dark:text-dark-ink border border-border-hairline dark:border-dark-border-hairline hover:scale-105'
                  }`}
                >
                  {store.shortMapName}
                </button>
              );
            })}
          </section>

          {directionsStore && (
            <section className="rounded-2xl bg-palette-cream/65 dark:bg-dark-surface-muted border border-border-strong dark:border-dark-border-strong p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <Navigation
                  className="w-5 h-5 text-warm-tangerine dark:text-dark-warm-tangerine shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold text-ink dark:text-dark-ink">
                    {directionsStore.name} 도보 안내
                  </h2>
                  <p className="text-xs text-ink-muted dark:text-dark-ink-muted mt-1 leading-relaxed break-keep">
                    {neighborhood} 자취방에서 큰길 방면으로 직진 후 첫 골목 우회전 ({directionsStore.distanceLabel})
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="경로 안내 닫기"
                onClick={() => setDirectionsStore(null)}
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-ink-muted dark:text-dark-ink-muted hover:text-ink dark:hover:text-dark-ink cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </section>
          )}
        </div>

        {/* Right 7 Cols: Store List */}
        <section className="lg:col-span-7 flex flex-col gap-3.5">
          {stores.map((store) => {
            const isSelected = activeStore.id === store.id;
            return (
              <article
                key={store.id}
                onClick={() => setActiveStoreId(store.id)}
                className={`cursor-pointer ${
                  isSelected
                    ? 'bezel-shell-active'
                    : 'bezel-shell hover:border-border-strong dark:hover:border-dark-border-strong'
                }`}
              >
                <div className="bezel-plate p-5 flex flex-col gap-3">
                  <header className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-ink-muted dark:text-dark-ink-muted mb-1 flex-wrap">
                        {store.badge && (
                          <>
                            <span className="font-semibold text-warm-tangerine dark:text-dark-warm-tangerine">
                              {store.badge}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="font-mono tabular-nums">{store.distanceLabel}</span>
                      </div>
                      <h2 className="text-lg font-bold text-ink dark:text-dark-ink break-keep">
                        {store.name}
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-1 text-ink dark:text-dark-ink shrink-0">
                      <Star
                        className="w-4 h-4 fill-palette-amber text-palette-amber"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {store.rating}
                      </span>
                    </div>
                  </header>

                  <p className="text-sm text-ink-muted dark:text-dark-ink-muted break-keep">
                    {store.description}
                  </p>

                  {isSelected && (
                    <footer className="grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDirectionsStore(store);
                          onCompleteStoreAction(`${store.name} 길찾기`, store.name);
                        }}
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-palette-cream dark:bg-dark-surface-muted hover:bg-palette-amber text-ink dark:text-dark-ink dark:hover:text-ink px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>길찾기</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCompleteStoreAction(`${store.name} 배달 연결`, store.name);
                        }}
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-palette-tangerine to-palette-coral hover:brightness-105 text-ink font-bold px-4 py-2.5 text-xs transition-all whitespace-nowrap cursor-pointer"
                      >
                        <Bike className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>배달앱 열기</span>
                      </button>
                    </footer>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
