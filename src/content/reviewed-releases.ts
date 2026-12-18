import type { PostSummary } from '../types/blog';
import type { PostCategory } from '../utils/blog';

// These public articles live in the read-only scheduled feed. Apply copy edits
// only after the publication gate and only while the source revision matches.
// The reader remains the authority for availability, dates, body and media.
type Revision = {
  published: string;
  modified_at: string;
  originalTitle: string;
  original: string;
  title: string;
  description: string;
  category: PostCategory;
  related: string[];
};

const revisions: Record<string, Revision> = {
  'kia-ev3-safe-exit-warning-settings': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-18T00:00:00.000Z',
    originalTitle: '기아 EV3에서 내리기 전 안전 하차 경고 설정하는 법',
    original:
      '국내 2026년형 기아 EV3의 하차 안전 메뉴와 경고가 뜨는 조건, 문을 열기 전 확인할 점을 기아 사용 설명서 기준으로 정리했어요.',
    title: '2026 기아 EV3 안전 하차 경고 설정과 작동 조건',
    description:
      'EV3를 안전한 곳에 세운 뒤 주행 준비 상태에서 ‘설정 → 차량 → 운전자 보조 → 주행 안전 → 하차 안전’을 켜세요. 뒤에서 오는 차를 경고하는 기능이므로 문을 열기 전에는 직접 뒤를 확인해야 해요.',
    category: '차량 사용법',
    related: ['ev3-gt-line-4wd-vs-gt', 'ev-isofix-child-seat-compatibility'],
  },
  'kia-ev3-power-tailgate-opening-height': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-17T12:00:00.000Z',
    originalTitle: '기아 EV3 트렁크가 천장에 닿기 전에 열림 높이 설정하는 법',
    original:
      '2026년형 국내 EV3에서 파워 테일게이트가 너무 높이 열릴 때, 단계별 높이를 고르거나 나만의 높이를 저장하는 방법을 정리했어요. 화면에 사용자 높이가 떠도 실제 저장됐는지 먼저 확인하세요.',
    title: 'EV3 트렁크 열림 높이 낮추기와 사용자 높이 저장법',
    description:
      '2026년형 EV3에서 파워 테일게이트 높이를 저장하려면 위쪽 공간이 충분한 곳에서 원하는 높이로 문을 여세요. 안쪽 버튼을 알림음이 날 때까지 길게 누르면 저장돼요. 높이를 저장하지 않고 ‘사용자 높이’만 고르면 문이 끝까지 열려요.',
    category: '차량 사용법',
    related: ['ev-roof-box-empty-efficiency', 'ev3-gt-line-4wd-vs-gt'],
  },
  'kia-ev6-front-wiper-service-position': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-17T00:00:00.000Z',
    originalTitle: '기아 EV6 앞유리 와이퍼를 세우고 교체하는 순서',
    original:
      '2026년형 국내 EV6 설명서를 기준으로 앞유리 와이퍼를 교체 위치로 옮기는 MIST 조작, 블레이드 분리와 장착, 교체 후 확인을 정리합니다.',
    title: '기아 EV6 앞유리 와이퍼 세우는 법과 블레이드 교체 순서',
    description:
      '2026년형 EV6 와이퍼는 얼어붙은 부분을 먼저 녹이고 시동을 끈 뒤 약 20초 안에 MIST를 약 2초 이상 유지해 세웁니다. 블레이드를 뺀 뒤에는 금속 암이 유리에 닿지 않게 잡으세요.',
    category: '점검·정비',
    related: ['ioniq5-winter-washer-wiper-check', 'ev-recirculation-fresh-air-winter'],
  },
  'ioniq5-rear-seat-folding-cargo': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-16T12:00:00.000Z',
    originalTitle: '아이오닉 5 뒷좌석 접기와 트렁크에 긴 짐 싣는 순서',
    original:
      '아이오닉 5 뒷좌석을 접기 전에 비워야 할 자리와 안전벨트 위치, 트렁크 리모트 폴딩 사용 조건, 짐을 내린 뒤 등받이 잠금 확인법을 정리합니다.',
    title: '아이오닉 5 뒷좌석 접는 법과 긴 짐을 안전하게 싣는 순서',
    description:
      '2025년형 아이오닉 5는 뒷좌석을 비우고 헤드레스트를 낮춘 뒤 안전벨트를 양옆으로 빼고 등받이를 접습니다. 짐을 내린 뒤에는 등받이를 앞뒤로 흔들어 잠겼는지 확인하세요.',
    category: '차량 사용법',
    related: ['ev-roof-box-empty-efficiency', 'ev-isofix-child-seat-compatibility'],
  },
  'ioniq5-iccb-portable-charger-current': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-16T00:00:00.000Z',
    originalTitle: '아이오닉 5 휴대용 충전기 전류 설정 전 확인할 것',
    original:
      '2025년형 아이오닉 5 국내 설명서 기준으로 휴대용 충전기 ICCB를 연결하기 전 접지와 전원 회로를 확인하고, 제어 박스 전류 설정과 이상 표시를 구분하는 법을 정리했습니다.',
    title: '아이오닉 5 휴대용 충전기(ICCB), 12A로 설정해도 될까?',
    description:
      '220V 표시만으로 아이오닉 5 휴대용 충전기를 12A로 설정할 수는 없습니다. 콘센트의 접지와 정격 전류, 같은 회로의 다른 부하를 확인하세요. 확인이 어려우면 전용 충전기를 이용하세요.',
    category: '충전 생활',
    related: [
      'ioniq5-ac-charging-current-setting',
      'ev-charging-cable-reach-parking',
      'ev-rain-charging-wet-connector',
    ],
  },
  'ioniq5-n-e-shift-paddle-settings': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-15T12:00:00.000Z',
    originalTitle: '아이오닉 5 N 가상 변속을 켜기 전 확인할 것',
    original:
      '국내 2025 아이오닉 5 N의 N e-Shift를 기준으로 N2 버튼 설정, 패들의 가상 변속 역할, 자동 변속 복귀와 기능 끄기의 차이를 정리했습니다.',
    title: '아이오닉 5 N 가상 변속 N e-Shift 설정과 패들 사용법',
    description:
      '2025년형 아이오닉 5 N은 기본 설정에서 N2 버튼으로 N e-Shift를 켜고 끕니다. 수동 변속 중 오른쪽 패들을 약 2초 누르면 가상 변속 기능은 켜진 채 자동 변속으로 돌아갑니다.',
    category: '차량 사용법',
    related: ['ev-regenerative-braking-modes', 'ev-regenerative-braking-brake-lights'],
  },
  'kia-ev9-digital-key-phone-registration': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-15T00:00:00.000Z',
    originalTitle: '기아 EV9 스마트폰 디지털키 등록 전 확인할 것',
    original:
      '국내 2025년형 EV9에서 디지털키 2를 처음 등록할 때 필요한 스마트키, Kia Connect 앱, NFC와 UWB 기기의 위치 차이를 정리했습니다.',
    title: '기아 EV9 디지털키 2 등록 방법과 NFC·UWB 스마트폰 위치',
    description:
      '2025년형 EV9에서 디지털키 2를 처음 등록하려면 Kia Connect 가입과 호환 스마트폰, 기존 스마트키가 필요합니다. 등록 중에는 시동을 끄거나 차량 화면을 바꾸지 마세요.',
    category: '차량 사용법',
    related: ['ev9-six-seat-swivel-vs-relaxation', 'used-ev-battery-warranty-transfer'],
  },
  'kia-ev6-climate-infotainment-panel': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-14T12:00:00.000Z',
    originalTitle: '기아 EV6 공조와 인포테인먼트 전환 버튼 사용법',
    original:
      '2026년형 국내 기아 EV6에서 화면 아래 전환 버튼으로 공조와 오디오 조작을 바꾸고, 기본 모드와 최근 사용 패널을 설정하는 방법을 정리했습니다.',
    title: 'EV6 공조와 인포테인먼트 전환 버튼, 기본 패널 설정법',
    description:
      '2026년형 EV6의 전환 버튼을 짧게 누르면 공조와 오디오 패널이 바뀌고, 길게 누르면 기본 패널을 고를 수 있습니다. 기본 모드를 ‘끄기’로 두면 마지막에 쓴 패널이 남습니다.',
    category: '차량 사용법',
    related: [
      'ev-recirculation-fresh-air-winter',
      'ev-heat-pump-ptc-heater',
      'ev6-hud-polarized-sunglasses-test',
    ],
  },
  'kia-ev3-ipedal-reverse-parking': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-14T00:00:00.000Z',
    originalTitle: '기아 EV3 후진 주차 전 아이 페달 설정 확인법',
    original:
      '국내 2026년형 EV3의 후진 설정과 계기판 표시를 살펴보고, 주차 중 R에서 D로 바꾼 뒤 아이 페달 상태를 확인하는 순서를 정리했습니다.',
    title: 'EV3 후진 주차 후 아이 페달이 바로 켜지지 않는 이유',
    description:
      '2026년형 EV3는 ‘후진 시 i-PEDAL 사용 안 함’ 설정에 따라 후진 뒤 작동 상태가 달라집니다. 계기판 표시가 회색이면 비활성 상태입니다. 주차할 때는 브레이크로 직접 속도를 조절하세요.',
    category: '차량 사용법',
    related: ['ev-regenerative-braking-modes', 'ev-regenerative-braking-brake-lights'],
  },
  'ev-highway-toll-discount-2027': {
    modified_at: '2026-12-18T13:38:52+09:00',
    published: '2026-12-13T12:00:00.000Z',
    originalTitle: '2027년 전기차 고속도로 통행료 20% 감면과 하이패스 확인법',
    original:
      '2027년 전기차·수소전기차 고속국도 통행료 감면율이 30%에서 20%로 내려갑니다. 일반 요금 1만 원 예시와 적용 조건, 하이패스 이용 내역에서 확인할 항목을 정리했습니다.',
    title: '2027년 전기차 고속도로 통행료 20% 감면과 하이패스 등록 조건',
    description:
      '2027년 전기차·수소전기차의 고속국도 통행료 감면율은 20%입니다. 감면 정보가 등록된 하이패스로 결제해야 하며, 다른 할인도 받을 수 있으면 가장 높은 감면율 하나만 적용됩니다.',
    category: '유지비',
    related: [
      'ev-hipass-owner-change-discount',
      'ev-annual-ownership-cost-worksheet',
      'seoul-ev-parking-discount-refund',
    ],
  },
};

export function reviewedRelease<T extends PostSummary>(post: T): T & { related?: string[] } {
  const revision = revisions[post.slug];
  if (
    !revision ||
    post.created_at !== revision.published ||
    post.title !== revision.originalTitle ||
    post.description !== revision.original
  )
    return post;
  const { title, description, category, related, modified_at } = revision;
  return { ...post, title, description, category, related, modified_at };
}
