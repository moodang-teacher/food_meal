import {
  BudgetId,
  ExcludeReason,
  HabitEntry,
  MealItem,
  MethodId,
  MethodOption,
  MoodId,
  MoodOption,
  NeighborhoodId,
  StoreItem,
  UserPreferences,
} from '../types';

export const IMAGES = {
  sundubuRamen:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_KCN4hEqdLEry4-Nx-cnwxHOq0lEFBd2ycQx3VN9SBs7VQl7biV6f5EjNriHkaEL_aJcHDHVQKAjjkvCWSLx_BWUu5zkZQJqDDqwAZJwCwGi7gt7QKtarp-eKUwSDJLJFu6y3OZaCEJVVxpkP1l8fu_cG1FV0zQPt0t-06fHysbSJLeoCkNb_BVe-bBMw8QCwcDxEnCRvA_vgcoAwtfSxrU2KIYcIF7-rOFimCZ7Y90vhkMjfMQ',
  eggSoyRice:
    'https://lh3.googleusercontent.com/aida/ALJJyrDKGWwWCxOFCuPOPn4d_fqlKUYlt4b35TVbTfU4pKDPzE47_Tsk_oIFvVFpCqjEgC-fz-_BY0I4AfwSfDX263fI4bqUi67iVRonM9vzXynVTicfDMxY8V7-91JX8C9-3gGbDsVQsomovMKT4p28SaBodEQGtFMR5YcGShwqC4bZrAl7txtjrX0tq_AsB6jK7yGXgad8OuXcBNLNjObEu9I_gLVawTLQzePNiJLQkAJaO8Bv3rR2',
  kimchiJjigae:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzybIArPZoK8UHQ_hTgkY8Pz3wCGrwcihVz5FZzFUBTpXHhBlqS5Kb9gvaKSc1uKKwcQZtMrw3woa-aBz1jqKwzMBLfthDEdm6BCF4-ZD3L3lnsf72ZKBcE1u8RajJoBZltfbP7z_COL30y3DsVDMZwRHuGQtBi8jSY4e8_qjL2FRp9EHfB4KaYCcwoYppH18C8eNUUvLzN7YSz6jy5ABzYw8HOuJgmK3nDYxem_MjRpUOr03FTQ',
  spicyTteokbokki: '/src/assets/images/spicy_tteokbokki_bowl_1796711164135.jpg',
  comfortCreamUdon: '/src/assets/images/comfort_cream_udon_1796711164662.jpg',
  salmonPoke: '/src/assets/images/salmon_poke_steak_1796711164456.jpg',
};

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: '지침·피곤함',
    label: '지침·피곤함',
    subtitle: '따뜻한 국물·설거지 최소',
    icon: 'moon',
    swatchHex: '#264653',
    cardGradient: 'bg-[#264653]',
    swatchLabel: '포근한 휴식',
    headline: '지치고 피곤한 오늘, 이런 메뉴 어때요?',
  },
  {
    id: '스트레스 폭발',
    label: '스트레스 폭발',
    subtitle: '매콤·바삭하게 확 풀리는 맛',
    icon: 'flame',
    swatchHex: '#E76F51',
    cardGradient: 'bg-[#E76F51]',
    swatchLabel: '시원한 해소',
    headline: '스트레스 풀고 싶은 오늘, 이런 메뉴 어때요?',
  },
  {
    id: '우울·위로 필요',
    label: '우울·위로 필요',
    subtitle: '부드럽고 포근한 집밥 느낌',
    icon: 'cloud-rain',
    swatchHex: '#2A9D8F',
    cardGradient: 'bg-[#2A9D8F]',
    swatchLabel: '부드러운 온기',
    headline: '따뜻한 위로가 필요한 오늘, 이런 메뉴 어때요?',
  },
  {
    id: '들뜸·특별한 날',
    label: '들뜸·특별한 날',
    subtitle: '기분 내기 좋은 플렉스 메뉴',
    icon: 'sparkles',
    swatchHex: '#F4A261',
    cardGradient: 'bg-[#F4A261]',
    swatchLabel: '설레는 보상',
    headline: '기분 좋은 특별한 오늘, 이런 메뉴 어때요?',
  },
];

export const METHOD_OPTIONS: MethodOption[] = [
  { id: '10분 자취요리', label: '10분 자취요리', icon: 'cooking-pot' },
  { id: '배달·포장', label: '배달·포장', icon: 'bike' },
  { id: '편의점 조합', label: '편의점 조합', icon: 'store' },
];

export const BUDGET_OPTIONS: BudgetId[] = ['1만원 이하', '1~2만원', '플렉스'];

export const EXCLUDE_REASONS: ExcludeReason[] = [
  '너무 헤비해요',
  '재료가 없어요',
  '배달로 바꿀래요',
];

export const APPLIANCE_OPTIONS = ['에어프라이어', '전자레인지', '인덕션·냄비'];
export const ALLERGEN_OPTIONS = ['갑각류 제외', '유제품 제외', '매운맛 줄이기'];
export const NEIGHBORHOOD_OPTIONS: NeighborhoodId[] = ['연남동', '망원동', '성수동', '강남역'];

export const DEFAULT_PREFERENCES: UserPreferences = {
  appliances: ['에어프라이어', '전자레인지'],
  excludedIngredients: ['갑각류 제외'],
  neighborhood: '연남동',
  darkMode: false,
};

export const MEALS_CATALOG: MealItem[] = [
  {
    id: 'sundubu-ramen',
    name: '순두부 열라면',
    reason: '지친 퇴근길, 설거지 적은 따뜻한 국물',
    shortDesc: '냄비 하나로 끝나는 칼칼·부드러운 국물',
    price: '4,500원',
    priceValue: 4500,
    prepLabel: '8분 · 냄비 하나',
    img: IMAGES.sundubuRamen,
    moods: ['지침·피곤함', '스트레스 폭발'],
    methods: ['10분 자취요리', '편의점 조합'],
    budget: '1만원 이하',
    isLight: false,
    minimalIngredients: true,
    allergens: ['매운맛'],
    appliances: ['인덕션·냄비', '전자레인지'],
    categoryTag: '국물류',
  },
  {
    id: 'egg-soy-rice',
    name: '계란 간장밥',
    reason: '기운 없을 때 5분 만에 완성',
    shortDesc: '기운 없을 때 5분 만에 완성',
    price: '2,800원',
    priceValue: 2800,
    prepLabel: '5분 · 전자레인지',
    img: IMAGES.eggSoyRice,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['10분 자취요리', '편의점 조합'],
    budget: '1만원 이하',
    isLight: true,
    minimalIngredients: true,
    allergens: [],
    appliances: ['전자레인지'],
    categoryTag: '간편밥',
  },
  {
    id: 'kimchi-jjigae',
    name: '1인 김치찌개',
    reason: '든든하게 속 채우는 집밥',
    shortDesc: '든든하게 속 채우는 집밥',
    price: '6,200원',
    priceValue: 6200,
    prepLabel: '12분 · 1인분',
    img: IMAGES.kimchiJjigae,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['10분 자취요리', '배달·포장'],
    budget: '1만원 이하',
    isLight: false,
    minimalIngredients: false,
    allergens: ['매운맛'],
    appliances: ['인덕션·냄비'],
    categoryTag: '국물류',
  },
  {
    id: 'rose-tteokbokki-set',
    name: '로제 떡볶이 & 바삭 군만두',
    reason: '스트레스가 한 번에 풀리는 매콤 꾸덕함',
    shortDesc: '에어프라이어 군만두 곁들인 매콤 로제',
    price: '11,500원',
    priceValue: 11500,
    prepLabel: '15분 · 1인 세트',
    img: IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발', '들뜸·특별한 날'],
    methods: ['배달·포장', '10분 자취요리'],
    budget: '1~2만원',
    isLight: false,
    minimalIngredients: false,
    allergens: ['유제품', '매운맛'],
    appliances: ['에어프라이어', '전자레인지'],
    categoryTag: '매콤분식',
  },
  {
    id: 'buldak-cheese-cup',
    name: '편의점 마크정식 2.0',
    reason: '불닭+치즈+소시지 조합으로 3분 스트레스 해소',
    shortDesc: '전자레인지 3분 만에 완성하는 매콤 조합',
    price: '6,800원',
    priceValue: 6800,
    prepLabel: '3분 · 전자레인지',
    img: IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발'],
    methods: ['편의점 조합', '10분 자취요리'],
    budget: '1만원 이하',
    isLight: false,
    minimalIngredients: true,
    allergens: ['유제품', '매운맛'],
    appliances: ['전자레인지'],
    categoryTag: '편의점 꿀조합',
  },
  {
    id: 'mala-tang-1p',
    name: '1인 마라탕 맞춤 토핑',
    reason: '얼얼하게 기분 전환되는 알싸한 국물',
    shortDesc: '청경채·분모자 듬뿍 넣은 1인 마라탕',
    price: '13,900원',
    priceValue: 13900,
    prepLabel: '25분 · 배달',
    img: IMAGES.sundubuRamen,
    moods: ['스트레스 폭발'],
    methods: ['배달·포장'],
    budget: '1~2만원',
    isLight: false,
    minimalIngredients: true,
    allergens: ['매운맛'],
    appliances: [],
    categoryTag: '국물류',
  },
  {
    id: 'mentaiko-cream-udon',
    name: '명란 크림 우동',
    reason: '부드럽고 고소한 크림이 마음을 포근하게 감싸줘요',
    shortDesc: '수란 톡 터뜨려 비벼 먹는 부드러운 면',
    price: '8,500원',
    priceValue: 8500,
    prepLabel: '10분 · 1팬',
    img: IMAGES.comfortCreamUdon,
    moods: ['우울·위로 필요', '들뜸·특별한 날'],
    methods: ['10분 자취요리', '배달·포장'],
    budget: '1만원 이하',
    isLight: true,
    minimalIngredients: false,
    allergens: ['유제품'],
    appliances: ['인덕션·냄비', '전자레인지'],
    categoryTag: '면류',
  },
  {
    id: 'soft-egg-porridge',
    name: '참치 야채 계란죽',
    reason: '속이 편안하고 따뜻해지는 가벼운 한 그릇',
    shortDesc: '부담 없이 속을 달래주는 따뜻한 죽',
    price: '4,200원',
    priceValue: 4200,
    prepLabel: '6분 · 전자레인지',
    img: IMAGES.eggSoyRice,
    moods: ['우울·위로 필요', '지침·피곤함'],
    methods: ['10분 자취요리', '편의점 조합'],
    budget: '1만원 이하',
    isLight: true,
    minimalIngredients: true,
    allergens: [],
    appliances: ['전자레인지'],
    categoryTag: '가벼운 집밥',
  },
  {
    id: 'warm-tofu-stew',
    name: '맑은 어묵 순두부 우동',
    reason: '맵지 않고 담백하게 몸을 녹여주는 국물',
    shortDesc: '가쓰오 육수에 순두부·우동면 쏙',
    price: '5,900원',
    priceValue: 5900,
    prepLabel: '7분 · 간편조리',
    img: IMAGES.comfortCreamUdon,
    moods: ['우울·위로 필요', '지침·피곤함'],
    methods: ['편의점 조합', '10분 자취요리', '배달·포장'],
    budget: '1만원 이하',
    isLight: true,
    minimalIngredients: true,
    allergens: [],
    appliances: ['전자레인지', '인덕션·냄비'],
    categoryTag: '국물류',
  },
  {
    id: 'salmon-avocado-poke',
    name: '연어 아보카도 포케 볼',
    reason: '가볍지만 근사하게 기분 내기 좋은 프레시 볼',
    shortDesc: '신선한 생연어·아보카도·바삭 마늘칩',
    price: '14,800원',
    priceValue: 14800,
    prepLabel: '20분 · 배달/포장',
    img: IMAGES.salmonPoke,
    moods: ['들뜸·특별한 날', '우울·위로 필요'],
    methods: ['배달·포장', '10분 자취요리'],
    budget: '1~2만원',
    isLight: true,
    minimalIngredients: true,
    allergens: [],
    appliances: [],
    categoryTag: '프레시 볼',
  },
  {
    id: 'premium-salmon-don',
    name: '특선 생연어 덮밥 & 트러플 감자',
    reason: '오늘 하루 나를 위한 확실한 플렉스 보상',
    shortDesc: '두툼한 숙성 연어와 트러플 사이드 세트',
    price: '24,500원',
    priceValue: 24500,
    prepLabel: '25분 · 프리미엄',
    img: IMAGES.salmonPoke,
    moods: ['들뜸·특별한 날'],
    methods: ['배달·포장'],
    budget: '플렉스',
    isLight: true,
    minimalIngredients: true,
    allergens: [],
    appliances: [],
    categoryTag: '플렉스',
  },
  {
    id: 'airfryer-garlic-steak',
    name: '에어프라이어 부채살 스테이크 덮밥',
    reason: '집에서도 10분 만에 레스토랑 분위기 완성',
    shortDesc: '구운 마늘·와사비 곁들인 1인 스테이크 볼',
    price: '16,500원',
    priceValue: 16500,
    prepLabel: '12분 · 에어프라이어',
    img: IMAGES.salmonPoke,
    moods: ['들뜸·특별한 날', '스트레스 폭발'],
    methods: ['10분 자취요리'],
    budget: '플렉스',
    isLight: false,
    minimalIngredients: true,
    allergens: [],
    appliances: ['에어프라이어'],
    categoryTag: '플렉스',
  },
  {
    id: 'cvs-premium-pasta',
    name: '편의점 명란 크림 파스타 조합',
    reason: '트러플 오일 한 방울로 편의점도 특별한 야식',
    shortDesc: '생크림 파스타 + 반숙란 + 김가루 꿀조합',
    price: '7,400원',
    priceValue: 7400,
    prepLabel: '4분 · 전자레인지',
    img: IMAGES.comfortCreamUdon,
    moods: ['들뜸·특별한 날', '우울·위로 필요'],
    methods: ['편의점 조합'],
    budget: '1만원 이하',
    isLight: false,
    minimalIngredients: true,
    allergens: ['유제품'],
    appliances: ['전자레인지'],
    categoryTag: '편의점 꿀조합',
  },
];

export const STORES_BY_NEIGHBORHOOD: Record<NeighborhoodId, StoreItem[]> = {
  연남동: [
    {
      id: 'yeonnam-night-kitchen',
      name: '연남동 밤부엌',
      shortMapName: '1 밤부엌',
      distanceLabel: '180m · 도보 3분',
      rating: '4.9',
      description: '1인분 포장·배달 가능 · 포장 시 1,000원 할인',
      badge: '가장 가까움',
      pinIndex: 1,
      pinPosition: { top: '24px', left: '32px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'hongdae-24-bunsik',
      name: '홍대 24시 분식집',
      shortMapName: '2 24시 분식',
      distanceLabel: '340m · 도보 5분',
      rating: '4.7',
      description: '최소주문 6,000원 · 심야 영업',
      pinIndex: 2,
      pinPosition: { top: '16px', right: '24px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'honbab-standard',
      name: '혼밥의 정석 연남점',
      shortMapName: '3 혼밥의 정석',
      distanceLabel: '490m · 도보 7분',
      rating: '4.8',
      description: '1인 정식 특화 · 15분 내 빠른 픽업 가능',
      pinIndex: 3,
      pinPosition: { bottom: '16px', right: '16px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
  ],
  망원동: [
    {
      id: 'mangwon-table',
      name: '망원 한그릇 식탁',
      shortMapName: '1 한그릇',
      distanceLabel: '150m · 도보 2분',
      rating: '4.9',
      description: '1인 국물·덮밥 전문 · 포장 1,500원 할인',
      badge: '가장 가까움',
      pinIndex: 1,
      pinPosition: { top: '24px', left: '32px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'mangwon-market-bunsik',
      name: '망원시장 야식포차',
      shortMapName: '2 야식포차',
      distanceLabel: '310m · 도보 5분',
      rating: '4.8',
      description: '최소주문 7,000원 · 즉시 조리 시작',
      pinIndex: 2,
      pinPosition: { top: '16px', right: '24px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'mangwon-gs25',
      name: '망원역 24시 편의마켓',
      shortMapName: '3 편의마켓',
      distanceLabel: '420m · 도보 6분',
      rating: '4.6',
      description: '간편식·밀키트 상시 재고 보유',
      pinIndex: 3,
      pinPosition: { bottom: '16px', right: '16px' },
      supportsDelivery: false,
      supportsPickup: true,
    },
  ],
  성수동: [
    {
      id: 'seongsu-solo-bowl',
      name: '성수 1인 키친',
      shortMapName: '1 1인 키친',
      distanceLabel: '210m · 도보 3분',
      rating: '4.9',
      description: '배달비 무료 프로모션 · 1인 맞춤 소분',
      badge: '가장 가까움',
      pinIndex: 1,
      pinPosition: { top: '24px', left: '32px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'seongsu-late-noodle',
      name: '서울숲 심야면가',
      shortMapName: '2 심야면가',
      distanceLabel: '380m · 도보 6분',
      rating: '4.8',
      description: '최소주문 8,000원 · 새벽 2시까지 영업',
      pinIndex: 2,
      pinPosition: { top: '16px', right: '24px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'seongsu-deli',
      name: '성수 샐러드·포케 바',
      shortMapName: '3 포케 바',
      distanceLabel: '520m · 도보 8분',
      rating: '4.7',
      description: '신선한 연어·아보카도 당일 손질',
      pinIndex: 3,
      pinPosition: { bottom: '16px', right: '16px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
  ],
  강남역: [
    {
      id: 'gangnam-one-pot',
      name: '역삼 1인 뚝배기',
      shortMapName: '1 뚝배기',
      distanceLabel: '160m · 도보 2분',
      rating: '4.8',
      description: '혼밥 좌석 완비 · 1인분 포장 1,000원 할인',
      badge: '가장 가까움',
      pinIndex: 1,
      pinPosition: { top: '24px', left: '32px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'gangnam-midnight-bunsik',
      name: '강남 24시 미식분식',
      shortMapName: '2 미식분식',
      distanceLabel: '290m · 도보 4분',
      rating: '4.7',
      description: '최소주문 8,000원 · 빠른 한집 배달',
      pinIndex: 2,
      pinPosition: { top: '16px', right: '24px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
    {
      id: 'gangnam-fresh-bowl',
      name: '테헤란 프레시 볼',
      shortMapName: '3 프레시 볼',
      distanceLabel: '470m · 도보 7분',
      rating: '4.9',
      description: '오피스텔 1인 픽업 인기 매장',
      pinIndex: 3,
      pinPosition: { bottom: '16px', right: '16px' },
      supportsDelivery: true,
      supportsPickup: true,
    },
  ],
};

export const INITIAL_HABIT_LOGS: HabitEntry[] = [
  {
    id: 'seed-1',
    dishName: '계란 간장밥 & 구운 김',
    dishImg: IMAGES.eggSoyRice,
    mood: '지침·피곤함',
    method: '10분 자취요리',
    dateLabel: '12월 2일 · 12:40',
    summary: '전자레인지 5분 간편 한 그릇',
    timestamp: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    id: 'seed-2',
    dishName: '1인 김치찌개',
    dishImg: IMAGES.kimchiJjigae,
    mood: '우울·위로 필요',
    method: '10분 자취요리',
    dateLabel: '11월 30일 · 20:15',
    summary: '따뜻한 집밥 스타일로 위로',
    timestamp: Date.now() - 1000 * 60 * 60 * 96,
  },
];

export function selectRecommendedMeals(params: {
  mood: MoodId;
  method: MethodId;
  budget: BudgetId;
  exclusions: ExcludeReason[];
  preferences: UserPreferences;
  rotationOffset: number;
}): MealItem[] {
  const { mood, method, budget, exclusions, preferences, rotationOffset } = params;

  const effectiveMethod: MethodId = exclusions.includes('배달로 바꿀래요')
    ? '배달·포장'
    : method;

  const scored = MEALS_CATALOG.map((meal, index) => {
    let score = 0;

    if (meal.moods.includes(mood)) score += 100;
    if (meal.methods.includes(effectiveMethod)) score += 60;
    if (meal.budget === budget) score += 35;

    if (exclusions.includes('너무 헤비해요')) {
      score += meal.isLight ? 40 : -35;
    }
    if (exclusions.includes('재료가 없어요')) {
      score += meal.minimalIngredients ? 35 : -25;
    }

    if (
      preferences.excludedIngredients.includes('유제품 제외') &&
      meal.allergens.includes('유제품')
    ) {
      score -= 80;
    }
    if (
      preferences.excludedIngredients.includes('매운맛 줄이기') &&
      meal.allergens.includes('매운맛')
    ) {
      score -= 80;
    }

    if (effectiveMethod === '10분 자취요리' && meal.appliances.length > 0) {
      const hasAppliance = meal.appliances.some((a) => preferences.appliances.includes(a));
      if (hasAppliance) score += 15;
    }

    return { meal, score, originalIndex: index };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.originalIndex - b.originalIndex;
  });

  const topPool = scored.slice(0, 6).map((s) => s.meal);
  if (rotationOffset === 0) {
    return topPool.slice(0, 3);
  }

  const rotated: MealItem[] = [];
  for (let i = 0; i < 3; i++) {
    rotated.push(topPool[(rotationOffset + i) % topPool.length]);
  }
  return rotated;
}
