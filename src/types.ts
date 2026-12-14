export type MoodId = '지침·피곤함' | '스트레스 폭발' | '우울·위로 필요' | '들뜸·특별한 날';
export type MethodId = '10분 자취요리' | '배달·포장' | '편의점 조합';
export type BudgetId = '1만원 이하' | '1~2만원' | '플렉스';
export type ExcludeReason = '너무 헤비해요' | '재료가 없어요' | '배달로 바꿀래요';
export type NeighborhoodId = '연남동' | '망원동' | '성수동' | '강남역';

export type AppView = 'view-mood' | 'view-results' | 'view-stores' | 'view-habits';

export type MoodIconKey = 'moon' | 'flame' | 'cloud-rain' | 'sparkles';
export type MethodIconKey = 'cooking-pot' | 'bike' | 'store';

export interface MoodOption {
  id: MoodId;
  label: string;
  subtitle: string;
  icon: MoodIconKey;
  swatchHex: string;
  cardGradient: string;
  swatchLabel: string;
  headline: string;
}

export interface MethodOption {
  id: MethodId;
  label: string;
  icon: MethodIconKey;
}

export interface MealItem {
  id: string;
  name: string;
  reason: string;
  shortDesc: string;
  price: string;
  priceValue: number;
  prepLabel: string;
  img: string;
  moods: MoodId[];
  methods: MethodId[];
  budget: BudgetId;
  isLight: boolean;
  minimalIngredients: boolean;
  allergens: string[];
  appliances: string[];
  categoryTag: string;
}

export interface StoreItem {
  id: string;
  name: string;
  shortMapName: string;
  distanceLabel: string;
  rating: string;
  description: string;
  badge?: string;
  minOrder?: string;
  pinIndex: number;
  pinPosition: { top?: string; bottom?: string; left?: string; right?: string };
  supportsDelivery: boolean;
  supportsPickup: boolean;
}

export interface HabitEntry {
  id: string;
  dishName: string;
  dishImg: string;
  mood: MoodId;
  method: MethodId;
  dateLabel: string;
  summary: string;
  isToday?: boolean;
  timestamp: number;
}

export interface UserPreferences {
  appliances: string[];
  excludedIngredients: string[];
  neighborhood: NeighborhoodId;
  darkMode: boolean;
}
