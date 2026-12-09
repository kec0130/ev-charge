export const USED_CAR_REVALIDATE_SECONDS = 60 * 60;

/** Hub pages use this survey onward. Earlier batches stay on the monthly pages only. */
export const HUB_SERIES_START = '2026-11-01';

/** A month-by-month trend is shown once this many survey months exist from HUB_SERIES_START. */
export const MIN_TREND_MONTHS = 2;

export type UsedCarBrandGroup = 'hyundai' | 'kia' | 'genesis' | 'tesla' | 'chevrolet';

export type UsedCarModel = {
  slug: string;
  /** Name used in the Korean title, matching how people search. */
  heading: string;
  group: UsedCarBrandGroup;
  /** Exact survey names and known renames. Matching is normalized, not a substring. */
  aliases: string[];
  relatedSlugs: string[];
  /** Overrides the generated note when old and new names, or mixed trims, need an explanation. */
  namingNote?: string;
};

const WARRANTY = 'used-ev-battery-warranty-transfer';
const SOH = 'ev-used-battery-soh-100-estimate';
const BLUELINK = 'used-hyundai-ev-bluelink-free-period';
const KIA_CERTIFIED = 'kia-certified-used-ev-visit-reservation';

export const USED_CAR_MODELS: UsedCarModel[] = [
  {
    slug: 'ioniq-5',
    heading: '아이오닉5',
    group: 'hyundai',
    aliases: [
      '현대 아이오닉5',
      '현대 아이오닉 5',
      '아이오닉5',
      '아이오닉 5',
      'IONIQ5',
      'IONIQ 5',
      '현대 IONIQ5',
      '현대 IONIQ 5',
    ],
    relatedSlugs: ['used-ioniq5-facelift-rear-wiper', WARRANTY, SOH, BLUELINK],
  },
  {
    slug: 'model-y',
    heading: '테슬라 모델Y',
    group: 'tesla',
    aliases: [
      '테슬라 MODEL Y',
      '테슬라 Model Y',
      '테슬라 모델 Y',
      '테슬라 모델Y',
      'MODEL Y',
      'Model Y',
      '모델 Y',
      '모델Y',
      'Tesla Model Y',
      '테슬라 모델Y 주니퍼',
      '테슬라 모델 Y 주니퍼',
      '테슬라 MODEL Y 주니퍼',
      '모델Y 주니퍼',
    ],
    relatedSlugs: [WARRANTY, SOH, 'model-y-towing-eye-vs-trailer-hitch'],
  },
  {
    slug: 'ev3',
    heading: 'EV3',
    group: 'kia',
    aliases: ['기아 EV3', '기아 EV 3', 'EV3', 'EV 3', '기아 더 뉴 EV3', '더 뉴 EV3'],
    relatedSlugs: [WARRANTY, SOH, 'ev3-gt-line-4wd-vs-gt', KIA_CERTIFIED],
  },
  {
    slug: 'ev9',
    heading: 'EV9',
    group: 'kia',
    aliases: ['기아 EV9', '기아 EV 9', 'EV9', 'EV 9', '기아 더 뉴 EV9', '더 뉴 EV9'],
    relatedSlugs: [WARRANTY, SOH, 'ev9-six-seat-swivel-vs-relaxation', KIA_CERTIFIED],
  },
  {
    slug: 'ev6',
    heading: 'EV6',
    group: 'kia',
    aliases: ['기아 EV6', '기아 EV 6', 'EV6', 'EV 6', '기아 더 뉴 EV6', '더 뉴 EV6'],
    relatedSlugs: [WARRANTY, SOH, 'ev6-long-range-premium-charging-cost', KIA_CERTIFIED],
  },
  {
    slug: 'ray-ev',
    heading: '레이 EV',
    group: 'kia',
    aliases: [
      '기아 레이 EV',
      '레이 EV',
      '기아 레이EV',
      '레이EV',
      '기아 더 뉴 레이 EV',
      '더 뉴 레이 EV',
    ],
    relatedSlugs: [WARRANTY, SOH, 'ray-ev-passenger-vs-van-seat-options', KIA_CERTIFIED],
  },
  {
    slug: 'gv60',
    heading: 'GV60',
    group: 'genesis',
    aliases: ['제네시스 GV60', 'GV60', '제네시스GV60', 'Genesis GV60'],
    relatedSlugs: [WARRANTY, SOH],
  },
  {
    slug: 'ioniq-6',
    heading: '아이오닉6',
    group: 'hyundai',
    aliases: [
      '현대 아이오닉6',
      '현대 아이오닉 6',
      '아이오닉6',
      '아이오닉 6',
      'IONIQ6',
      'IONIQ 6',
      '현대 IONIQ6',
      '현대 IONIQ 6',
    ],
    relatedSlugs: [WARRANTY, SOH, BLUELINK, 'ioniq6-brake-disc-cleaning-bdc'],
  },
  {
    slug: 'casper-electric',
    heading: '캐스퍼 일렉트릭',
    group: 'hyundai',
    aliases: [
      '현대 캐스퍼 일렉트릭',
      '캐스퍼 일렉트릭',
      '현대 캐스퍼 EV',
      '캐스퍼 EV',
      'Casper Electric',
    ],
    relatedSlugs: [WARRANTY, SOH, BLUELINK, 'casper-electric-2027-premium-inspiration'],
  },
  {
    slug: 'niro-ev',
    heading: '니로 EV',
    group: 'kia',
    aliases: [
      '기아 니로 EV',
      '니로 EV',
      '기아 니로EV',
      '니로EV',
      '기아 디올뉴니로',
      '디올뉴니로',
      '기아 디 올 뉴 니로',
      '디 올 뉴 니로',
      '기아 디 올 뉴 니로 EV',
      '디 올 뉴 니로 EV',
      '기아 The New Niro',
      'The New Niro EV',
    ],
    relatedSlugs: [WARRANTY, SOH, KIA_CERTIFIED],
    namingNote:
      '2세대 조사명 ‘기아 디올뉴니로’와 이전 조사명 ‘기아 니로 EV’를 니로 EV 계열로 모았습니다. 니로 플러스는 용도가 달라 포함하지 않습니다. 같은 달에 두 이름이 있으면 행을 나누어 보여 줍니다.',
  },
  {
    slug: 'model-3',
    heading: '테슬라 모델3',
    group: 'tesla',
    aliases: [
      '테슬라 MODEL 3',
      '테슬라 Model 3',
      '테슬라 모델 3',
      '테슬라 모델3',
      'MODEL 3',
      'Model 3',
      '모델 3',
      '모델3',
      'Tesla Model 3',
      '테슬라 모델3 하이랜드',
      '테슬라 모델 3 하이랜드',
      '테슬라 MODEL 3 하이랜드',
      '모델3 하이랜드',
    ],
    relatedSlugs: [WARRANTY, SOH, 'model3-car-wash-neutral-free-roll'],
  },
  {
    slug: 'kona-electric',
    heading: '코나 일렉트릭',
    group: 'hyundai',
    aliases: [
      '현대 코나 일렉트릭',
      '코나 일렉트릭',
      '현대 코나 EV',
      '코나 EV',
      '현대 코나 Electric',
      '코나 Electric',
      '현대 디 올 뉴 코나 일렉트릭',
      '디 올 뉴 코나 일렉트릭',
      '현대 더 뉴 코나 일렉트릭',
      '더 뉴 코나 일렉트릭',
    ],
    relatedSlugs: [WARRANTY, SOH, BLUELINK, 'kona-electric-december-benefits-quote'],
  },
  {
    slug: 'bolt-ev',
    heading: '볼트 EV',
    group: 'chevrolet',
    aliases: [
      '쉐보레 볼트',
      '쉐보레 볼트 EV',
      '쉐보레 볼트 EUV',
      '볼트 EV',
      '볼트 EUV',
      'Bolt EV',
      'Bolt EUV',
      'Chevrolet Bolt',
      'Chevrolet Bolt EV',
      'Chevrolet Bolt EUV',
    ],
    relatedSlugs: [WARRANTY, SOH],
    namingNote:
      '조사 원본 이름은 ‘쉐보레 볼트’입니다. 볼트 EV와 볼트 EUV가 한 범위에 함께 들어가 있을 수 있어, 매물을 볼 때는 어느 쪽인지 따로 확인하는 편이 좋습니다.',
  },
  {
    slug: 'model-s',
    heading: '테슬라 모델S',
    group: 'tesla',
    aliases: [
      '테슬라 MODEL S',
      '테슬라 Model S',
      '테슬라 모델 S',
      '테슬라 모델S',
      'MODEL S',
      '모델 S',
      '모델S',
      'Tesla Model S',
    ],
    relatedSlugs: [WARRANTY, SOH],
  },
  {
    slug: 'model-x',
    heading: '테슬라 모델X',
    group: 'tesla',
    aliases: [
      '테슬라 MODEL X',
      '테슬라 Model X',
      '테슬라 모델 X',
      '테슬라 모델X',
      'MODEL X',
      '모델 X',
      '모델X',
      'Tesla Model X',
    ],
    relatedSlugs: [WARRANTY, SOH],
  },
  {
    slug: 'soul-ev',
    heading: '쏘울 EV',
    group: 'kia',
    aliases: ['기아 쏘울 EV', '쏘울 EV', '기아 쏘울EV', '쏘울EV', '기아 쏘울 부스터 EV', '쏘울 부스터 EV'],
    relatedSlugs: [WARRANTY, SOH, KIA_CERTIFIED],
  },
];
