import type { BodyEdit } from '../utils/reviewed-article';

// Editorial revisions for existing public posts, indexed by the original block position.
// A changed publication always takes priority. Never derive the index from this file.
export const bodyEdits: Record<string, BodyEdit> = {
  'ev-charging-operator-change': {
    source: 'b8e2dd8fd32486b034c459aeb038eacc7eb7cb3c064d02d668e4086b0c28b069',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '같은 주차장에서도 충전기마다 운영사가 바뀌는 날이 다를 수 있습니다. ',
          },
          {
            text: '충전기 본체에 적힌 번호',
            bold: true,
          },
          {
            text: '를 새 운영사 앱에서 찾아보세요.',
          },
        ],
      },
      '2': '2020년 용인휴게소 충전기입니다. 충전소 안내판과 별도로 본체에도 이용 안내가 붙어 있습니다.',
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '충전기 화면이나 옆면에 운영사 이름과 기기 번호가 있습니다. 새 앱에 기기가 없거나 주소와 번호가 현장과 다르면 본체에 적힌 고객센터에 기기 번호를 알려 주고 이용 방법을 물어보세요.',
          },
        ],
      },
      '4': '운영사가 바뀐 뒤 결제 방법과 이전 내역을 확인하는 순서입니다.',
      '6': {
        kind: 'table',
        rows: [
          ['항목', '확인할 곳', '확인할 내용'],
          [
            '회원 앱과 등록 카드',
            '새 운영사 앱과 변경 공지',
            '기존 계정과 카드를 쓸 수 있는지, 새로 가입하거나 카드를 다시 등록해야 하는지',
          ],
          [
            '타사 회원카드',
            '카드 발급사의 로밍 요금표',
            '새 운영사 충전기에서 쓸 수 있는 카드인지, 적용 단가는 얼마인지',
          ],
          [
            '영수증과 포인트',
            '결제했던 앱과 카드 발급사, 두 운영사의 공지',
            '영수증 조회 방법, 포인트 이관 대상과 시기, 유효기간',
          ],
        ],
      },
      '7': {
        kind: 'paragraph',
        items: [
          {
            text: '예전에 쓰던 타사 회원카드가 계속 인식되더라도 충전 전에 ',
          },
          {
            text: '카드 발급사의 로밍 요금표',
            href: '/blog/ev-charging-roaming-card-rates',
          },
          {
            text: '에서 새 운영사와 완속·급속 구분에 맞는 단가를 확인하세요.',
          },
        ],
      },
      '8': '2020년 촬영한 공근면 충전소입니다.',
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: 'SK일렉링크의 2026년 11월 4일 공지',
            href: 'https://m.skelectlink.co.kr/news/notice/1000811?bbsId=BBSMSTR_000000000001&modal=core-values&no=2',
          },
          {
            text: '에 따르면 KEVIT 충전기는 11월 3일부터 순차적으로 이관됐습니다. 이관이 끝난 기기에서는 KEVIT 앱으로 충전을 시작할 수 없습니다. SK일렉링크 앱을 쓰려면 별도 계정이 필요합니다.',
          },
        ],
      },
      '11': {
        kind: 'paragraph',
        items: [
          {
            text: 'KEVIT 충전 서비스와 등록 카드 자동결제는 2026년 12월 31일에 종료됩니다. 앱의 과거 내역 조회는 종료 후에도 일정 기간 유지될 예정입니다. 유효기간이 지나 소멸한 포인트는 이관 대상이 아닙니다. 이관 날짜와 방법은 공지에 따로 나오지 않았습니다.',
          },
        ],
      },
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '이전 영수증은 결제했던 앱에서 먼저 찾아보세요. 로밍 카드나 현장 결제 영수증은 ',
          },
          {
            text: '결제 방식별 영수증 조회 방법',
            href: '/blog/ev-charging-receipt-lookup',
          },
          {
            text: '을 참고하세요.',
          },
        ],
      },
      '13': {
        kind: 'paragraph',
        items: [
          {
            text: '이 사례는 2026년 12월 19일 SK일렉링크 공식 공지에서 확인했습니다.',
          },
        ],
      },
    },
  },
  'ev-charging-idle-fee-check': {
    source: 'e37932e519543537ab735a93a1a736d45d90e28a150dc3e3f312bdf76905ef1d',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '충전기 화면의 ‘완료’는 충전이 끝났다는 의미일 뿐, 계속 주차해도 된다는 뜻은 아닙니다. ',
          },
          {
            text: '채비 FAQ',
            href: 'https://chaevi.com/kr/customer/faq.php?cate=8&search_item=&search_order=&startPage=20',
          },
          {
            text: '의 10분 기준을 적용하면 18시에 충전을 마친 차는 ',
          },
          {
            text: '18시 10분 전에 충전 구역을 비워야 합니다.',
            bold: true,
          },
        ],
      },
      '1': '충전 종료 후 10분을 기준으로 계산한 예시입니다.',
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '예상보다 많이 청구됐다면 ',
          },
          {
            text: '어디서 어떤 비용을 청구했는지',
            bold: true,
          },
          {
            text: ' 보세요. 운영사의 미출차·혼잡 수수료, 주차요금, 충전구역 위반 과태료는 별개입니다. 주차가 무료여도 미출차 수수료는 붙을 수 있습니다. ',
          },
          {
            text: '채비 이용약관',
            href: 'https://www.chaevi.com/kr/etc/agreement.php',
          },
          {
            text: ' · ',
          },
          {
            text: '충전 방해행위 관련 시행령',
            href: 'https://www.law.go.kr/lsLinkProc.do?joNo=001808&lsClsCd=L&lsNm=%ED%99%98%EA%B2%BD%EC%B9%9C%ED%99%94%EC%A0%81+%EC%9E%90%EB%8F%99%EC%B0%A8%EC%9D%98+%EA%B0%9C%EB%B0%9C+%EB%B0%8F+%EB%B3%B4%EA%B8%89+%EC%B4%89%EC%A7%84%EC%97%90+%EA%B4%80%ED%95%9C+%EB%B2%95%EB%A5%A0+%EC%8B%9C%ED%96%89%EB%A0%B9&mode=11',
          },
        ],
      },
      '5': '충전 칸을 비운 시각과 주차장을 나간 시각을 따로 기록하세요.',
      '6': {
        kind: 'paragraph',
        items: [
          {
            text: '아파트 충전기를 이용했다면 ',
          },
          {
            text: '충전 단가와 주차요금 확인 방법',
            href: '/blog/apartment-ev-charging-rate-check',
          },
          {
            text: '을 참고하세요.',
          },
        ],
      },
      '8': {
        kind: 'paragraph',
        items: [
          {
            text: '채비의 ',
          },
          {
            text: '미출차 수수료',
            bold: true,
          },
          {
            text: '는 ',
          },
          {
            text: '충전 종료 후 10분 경과',
            href: 'https://chaevi.com/kr/customer/faq.php?cate=8&search_item=&search_order=&startPage=20',
          },
          {
            text: '가 기본 기준이지만, ',
          },
          {
            text: '충전소마다 시간과 금액이 달라질 수 있습니다',
            href: 'https://chaevi.com/kr/customer/notice.php?bgu=view&idx=114',
          },
          {
            text: '.',
          },
        ],
      },
      '9': {
        kind: 'paragraph',
        items: [
          {
            text: '테슬라 수퍼차저 중 혼잡 수수료가 적용되는 지점에서는 배터리 잔량이 일정 수준에 이르면 ',
          },
          {
            text: '충전 중에도',
            bold: true,
          },
          {
            text: ' 요금이 붙을 수 있습니다. ',
          },
          {
            text: '지점별 혼잡 수수료 확인 방법',
            href: '/blog/tesla-supercharger-congestion-fee-check',
          },
          {
            text: ' · ',
          },
          {
            text: '테슬라 국내 이용약관',
            href: 'https://www.tesla.com/ko_kr/legal/terms',
          },
        ],
      },
      '10': '중국 둥관에 설치된 테슬라 수퍼차저입니다.',
      '12': {
        kind: 'list',
        rows: [
          [
            {
              text: '1. 기기 번호와 운영사를 확인하세요.',
              bold: true,
            },
            {
              text: ' 충전카드 발급사와 운영사가 다르면 두 곳의 이름을 적어 두세요. 현장 규정은 운영사에서, 청구 내역은 결제한 서비스에서 확인합니다.',
            },
          ],
          [
            {
              text: '2. 수수료가 언제부터 붙는지 보세요.',
              bold: true,
            },
            {
              text: ' 앱이나 충전기에서 ‘미출차’, ‘혼잡’, ‘점거’ 항목을 찾으세요. 충전 종료 시각과 배터리 잔량 중 무엇이 기준인지, 차를 옮길 시간은 몇 분인지 안내가 없으면 운영사에 문의하세요.',
            },
          ],
          [
            {
              text: '3. 충전 완료와 혼잡 수수료 알림을 켜세요.',
              bold: true,
            },
            {
              text: ' 식사나 쇼핑을 하러 간다면 차까지 걸리는 시간을 감안해 예상 완료 시각보다 여유 있게 돌아오세요.',
            },
          ],
        ],
      },
      '14': {
        kind: 'paragraph',
        items: [
          {
            text: '문의할 때는 ',
          },
          {
            text: '충전소 이름과 기기 번호, 충전 종료 시각, 차를 옮긴 시각, 청구 항목과 금액',
            bold: true,
          },
          {
            text: '을 알려 주세요. 혼잡 수수료라면 알림이 온 시각도 적어 두세요. 카드 승인 문자만 있다면 ',
          },
          {
            text: '결제처별 충전 영수증 조회 방법',
            href: '/blog/ev-charging-receipt-lookup',
          },
          {
            text: '을 참고하세요.',
          },
        ],
      },
      '15': {
        kind: 'paragraph',
        items: [
          {
            text: '채비 FAQ',
            href: 'https://chaevi.com/kr/customer/faq.php?cate=8&search_item=&search_order=&startPage=20',
          },
          {
            text: '에 따르면 비회원은 미출차 수수료를 선결제하고 출차가 확인되면 돌려받습니다. 예를 들어 충전요금 6,000원과 수수료 5,000원을 합쳐 11,000원이 승인돼도 수수료가 전액 취소되면 실제 부담액은 6,000원입니다.',
          },
        ],
      },
      '16': {
        kind: 'paragraph',
        items: [
          {
            text: '국내 운영사 안내와 관련 법령은 2026년 12월 18일에 확인했습니다.',
          },
        ],
      },
    },
    coverCredit: {
      original:
        'Sharon Hahn Darlin / Wikimedia Commons · 크롭 및 크기 조정. 제주 서귀포 충전소 참고 사진. 이 지점의 수수료 부과 여부를 보여주는 사진은 아닙니다.',
      text: 'Sharon Hahn Darlin / Wikimedia Commons · 크롭 및 크기 조정. 제주 서귀포 충전소 참고 사진.',
    },
  },
  'ioniq5-rear-occupant-alert': {
    source: 'f712d4ff259c39d24460978c6a06001314e973d7b8b2377d8f76def2cb88d5e5',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '뒷좌석에 가방만 뒀다 꺼내도 계기판에 알림이 뜰 수 있습니다.',
            bold: true,
          },
          {
            text: ' 기본형은 뒷문을 열고 닫은 기록으로 알림을 띄웁니다. 어드밴스드 사양은 차를 잠근 뒤 실내 움직임도 감지합니다.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '2026년 12월 18일 확인한 국내 2027년형 아이오닉 5(NE1) 설명서 기준입니다. 연식과 장착 사양에 따라 기능이 다릅니다.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '뒷문을 열었다 닫은 뒤 시동을 끄고 운전석 문을 열면 계기판에 안내가 뜹니다. ',
          },
          {
            text: '현대자동차 설명서',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2027/ko_KR/convenience_device_advanced_rear_seat_passenger_notification.html',
          },
          {
            text: '에 따르면 기본형은 시동을 끄고 문을 잠글 때 뒷문 개폐 기록을 지웁니다. 문을 잠그지 않으면 이전 기록이 남아 안내가 다시 뜰 수 있습니다.',
          },
        ],
      },
      '4': '해외 사양 아이오닉 5의 뒷문 위치입니다.',
      '6': {
        kind: 'paragraph',
        items: [
          {
            text: '어드밴스드 후석 승객 알림',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2027/ko_KR/convenience_device_rear_seat_passenger_notification.html',
          },
          {
            text: '은 1차 안내 후 운전석 문을 닫고 모든 문을 잠그면 10분간 실내 움직임을 감지합니다. 움직임이 있으면 약 25초간 경고음이 울리고 비상등이 깜빡입니다. 움직임이 계속되면 최대 8회까지 경고하며 블루링크 가입자에게는 문자도 보냅니다.',
          },
        ],
      },
      '7': '계기판에 1차 알림이 뜬 경우에만 2차 알림이 작동합니다.',
      '8': {
        kind: 'table',
        rows: [
          ['상황', '먼저 확인할 것'],
          ['내릴 때 계기판에만 안내가 뜸', '뒷문을 열었다 닫은 기록이 있는지 살펴보세요.'],
          [
            '잠근 뒤 경고음이 울리고 비상등이 깜빡임',
            '즉시 차로 돌아가 뒷좌석을 확인하세요. 비어 있다면 열린 창문이나 움직이는 물건이 있는지 살펴보세요.',
          ],
          ['알림이 없었음', '내리기 전에 뒷좌석을 직접 확인하세요.'],
        ],
      },
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: '정차한 뒤 중앙 화면에서 ‘설정 → 차량 → 편의 → 후석 승객 알림’을 여세요. 2차 알림용 센서가 있는지는 출고 사양표나 차량 설명서에서 ‘어드밴스드 후석 승객 알림’ 항목을 확인하세요.',
          },
        ],
      },
      '11': '일본 사양 아이오닉 5의 중앙 화면 위치입니다.',
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '움직임이 작거나 좌석과 짐에 가리면 센서가 놓칠 수 있습니다. 어린이나 반려동물을 차 안에 남겨 두고 시험하지 마세요. 경고가 반복되면 먼저 차 안을 확인하세요. 서비스센터에는 계기판에만 안내가 떴는지, 잠근 뒤 경고음과 비상등도 작동했는지 알려 주세요.',
          },
        ],
      },
    },
  },
  'kia-ev3-safe-exit-warning-settings': {
    source: '9ae4c4ca4fa2c1e8360594695560bbf927a14c6708b5dd9e8169e22331aa6bd8',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '2026년형 국내 EV3(SV1)의 안전 하차 경고는 뒤에서 오는 차와 부딪힐 위험을 알려 줍니다.',
            bold: true,
          },
          {
            text: ' 문을 자동으로 잠그지는 않아요. 경고가 뜨면 문을 여는 동작을 멈추고 뒤쪽을 확인하세요.',
          },
        ],
      },
      '2': {
        kind: 'paragraph',
        items: [
          {
            text: '안전한 곳에 정차한 뒤 주행 준비 상태(DRIVE READY)에서 중앙 화면의 ‘설정 → 차량 → 운전자 보조 → 주행 안전 → 하차 안전’을 켜세요. 시동을 껐다 켜도 설정은 유지돼요. 메뉴가 보이지 않으면 내 차의 적용 사양과 ',
          },
          {
            text: '기아 EV3 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00736.html',
          },
          {
            text: '를 확인하세요.',
          },
        ],
      },
      '3': '사진 중앙의 인포테인먼트 화면에서 하차 안전을 설정해요.',
      '5': {
        kind: 'paragraph',
        items: [
          {
            text: '후측방 레이더가 충돌 위험을 감지하면 사이드미러 경고등이 깜빡이고 실내에 경고문과 경고음이 나와요. ',
          },
          {
            text: '기아 EV3 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00734.html',
          },
          {
            text: '의 ',
          },
          {
            text: '작동 속도 조건',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00739.html',
          },
          {
            text: '은 내 차 시속 3km 이하, 뒤차 시속 6km 이상이에요. 이때도 레이더가 차를 놓칠 수 있어요.',
          },
        ],
      },
      '6': '손잡이를 당기기 전에 거울과 어깨 너머로 뒤를 살피세요.',
      '8': '화살표는 도로변에서 뒤차가 다가오는 방향을 표시해요.',
      '9': {
        kind: 'table',
        rows: [
          ['상황', '어떻게 하면 좋을까요'],
          [
            '경고등이 깜빡이거나 경고음이 울릴 때',
            '문 열기를 멈추고 위험이 지나가면 뒤쪽을 다시 확인하세요.',
          ],
          ['경고가 없고 뒤가 잘 안 보일 때', '뒤쪽 시야를 확보하고 내리는 쪽이 안전한지 살피세요.'],
          [
            '시동을 끄고 한참 짐을 챙겼을 때',
            '경고 기능이 해제됐을 수 있어요. 내리기 직전에 직접 주변을 살피세요.',
          ],
        ],
      },
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: '안전 하차 경고',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00739.html',
          },
          {
            text: '는 시동을 끈 뒤 약 3분간 작동하며 문을 잠그면 바로 해제돼요. 다른 경고가 겹치거나 주변이 시끄러우면 경고를 놓칠 수 있어요. 안전하게 내릴 곳에 차를 세우고 뒤따르는 차량과 자전거, 오토바이, 보행자를 직접 확인하세요.',
          },
        ],
      },
    },
  },
  'kia-ev3-power-tailgate-opening-height': {
    source: '774a28b0e288ad21581c582fafb10805808b04cf55a0c9f63382145f7f1a6062',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: 'EV3 트렁크가 너무 높이 열리면 1~3단계 중 하나를 고르거나 원하는 높이를 직접 저장하세요.',
            bold: true,
          },
          {
            text: ' 처음에 높이를 저장하지 않고 ‘사용자 높이’만 선택하면 문이 끝까지 열려요.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '국내 2026년형 기아 EV3(SV1) 중 파워 테일게이트가 달린 차량 기준이에요. 처음 설정할 때는 차 뒤와 위에 공간이 충분하고 사람이나 물건이 지나가지 않는 곳을 고르세요.',
          },
        ],
      },
      '2': '테일게이트가 위로 열리는 공간까지 살펴보세요.',
      '4': {
        kind: 'paragraph',
        items: [
          {
            text: '기아 EV3 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00431.html',
          },
          {
            text: '에 따라 ‘설정 → 차량 → 도어 → 파워 테일게이트 열림 높이’를 여세요. 완전열림, 3단계, 2단계, 1단계, 사용자 높이 설정 중 고를 수 있어요. 설명서에 단계별 높이가 cm로 나오지 않아 실제로 어디까지 열리는지 확인해야 해요.',
          },
        ],
      },
      '5': '사진 오른쪽 화면의 차량 설정에서 열림 높이를 고르세요.',
      '7': {
        kind: 'paragraph',
        items: [
          {
            text: '문을 원하는 높이까지 손으로 연 뒤 안쪽 열림·닫힘 버튼을 길게 누르세요. 알림음이 울리면 ',
          },
          {
            text: '사용자 높이',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00432.html',
          },
          {
            text: '로 바뀌어요. 문을 닫았다가 다시 열어 저장한 위치에서 멈추는지 확인하세요.',
          },
        ],
      },
      '8': '파워 테일게이트 높이를 저장하는 순서예요.',
      '10': {
        kind: 'table',
        rows: [
          ['지금 보이는 상황', '확인할 것'],
          [
            '사용자 높이인데 끝까지 열려요',
            '넓은 곳에서 원하는 높이에 맞춘 뒤 안쪽 버튼을 알림음이 날 때까지 누르세요.',
          ],
          [
            '운전자 프로필을 바꾸니 다르게 열려요',
            '프로필마다 저장된 높이가 다를 수 있어요. 운전할 프로필에서 다시 확인하세요.',
          ],
          [
            '높이 변경 메뉴가 안 보여요',
            '파워 테일게이트 적용 여부와 활성화 상태를 확인하세요. 화면 메뉴 이름이나 위치는 업데이트로 달라질 수 있어요.',
          ],
        ],
      },
      '11': {
        kind: 'paragraph',
        items: [
          {
            text: '지하 주차장에서는 문이 열리는 도중에 천장 배관에 닿을 수 있어요. 문이 움직일 공간이 충분한지 확실하지 않으면 더 넓은 자리로 옮긴 뒤 여세요.',
          },
        ],
      },
    },
  },
  'kia-ev6-front-wiper-service-position': {
    source: '5c079869dd3caab640fa2e416adccda4bc4979aec96e9a9bb67b04be68188cb4',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '앞유리 와이퍼가 맨 위에서 멈춘 뒤에 암을 세우세요.',
            bold: true,
          },
          {
            text: ' 겨울에는 스위치를 조작하기 전에 유리와 블레이드 사이의 얼음부터 녹여야 합니다.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '기아의 국내 2026년형 EV6(CV1) 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/CV1/2026/ko_KR/topics/chapter8_10_1.html',
          },
          {
            text: '를 기준으로 했습니다. 블레이드 규격, 레버 방향과 잠금 방식은 차종과 연식에 따라 다릅니다.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '주차한 뒤 앞유리 아래쪽과 블레이드 주변의 눈과 얼음을 제거하세요. 고무 날이 유리에 얼어붙었다면 MIST를 작동하거나 손으로 잡아떼지 마세요.',
          },
        ],
      },
      '4': '평소 와이퍼가 멈추는 위치를 보여주는 예시입니다. 교체할 때는 와이퍼를 위로 옮긴 뒤 들어 올리세요.',
      '6': {
        kind: 'list',
        rows: [
          [
            {
              text: '차량 시동을 끕니다.',
            },
          ],
          [
            {
              text: '약 20초 안에 와이퍼 스위치를 MIST에 놓고 약 2초 이상 유지합니다.',
            },
          ],
          [
            {
              text: '와이퍼가 맨 위에서 멈추면 암을 세웁니다. 덜 올라왔다면 억지로 당기지 말고 결빙 여부와 시동을 끈 뒤 지난 시간을 확인합니다.',
            },
          ],
        ],
      },
      '7': '2026년형 국내 EV6의 와이퍼를 교체 위치로 옮기는 순서입니다.',
      '9': {
        kind: 'paragraph',
        items: [
          {
            text: '잠금쇠를 세우고 블레이드를 아래로 빼낸 뒤 규격에 맞는 새 블레이드를 끼우세요. ',
          },
          {
            text: '금속 암이 유리를 치면 깨질 수 있습니다.',
            bold: true,
          },
          {
            text: ' 암을 손으로 받치고 뒤로 너무 당기지 마세요. 고정 상태를 확인한 뒤 암을 조심스럽게 내리고 와이퍼를 한 번 작동하세요.',
          },
        ],
      },
      '10': '고무 날과 프레임을 확대한 예시입니다. 교체품은 EV6에 맞는 규격으로 고르세요.',
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '오염이 의심되면 깨끗한 물과 부드러운 천으로 유리와 고무 날을 닦으세요. 그래도 줄이 남거나 떨림과 소음이 계속되면 블레이드와 암의 장력을 점검받으세요.',
          },
        ],
      },
    },
  },
  'ioniq5-rear-seat-folding-cargo': {
    source: 'd7bb0233c3a78216e2a425324832f1632845c4204510014f75f2687a92e4ef6f',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '차를 완전히 세우고 뒷좌석을 비운 뒤 짐이 지나갈 쪽만 접으세요.',
            bold: true,
          },
          {
            text: ' 짐은 앞좌석 등받이 높이까지만 싣고 앞으로 밀리지 않게 고정합니다.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '국내 2025년형 아이오닉 5(NE1) 취급설명서',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C3N0UE09B.html',
          },
          {
            text: ' 기준입니다. 아이오닉 5 N 등 다른 모델이나 연식의 조작법은 해당 차량 설명서를 따르세요.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '튀어나온 손잡이까지 포함해 짐의 가장 긴 변을 재세요. 길이가 조금 모자라면 ',
          },
          {
            text: '뒷좌석을 앞으로 옮길 수 있는지',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/safety_system_seat.html',
          },
          {
            text: ' 살펴보세요. 좌석을 옮긴 뒤에도 탑승자가 편히 앉아 안전벨트를 맬 수 있어야 합니다.',
          },
        ],
      },
      '4': '아이오닉 5 모던의 뒷좌석입니다. 접이 레버 위치는 내 차 설명서에서 확인하세요.',
      '7': {
        kind: 'list',
        rows: [
          [
            {
              text: '차를 완전히 세우고 모두 내린 뒤 뒷좌석과 주변에 사람, 반려동물, 짐이 없는지 봅니다.',
            },
          ],
          [
            {
              text: '앞좌석 등받이를 바로 세우고 접을 뒷좌석의 헤드레스트를 내립니다. 안전벨트는 양옆으로 빼 둡니다.',
            },
          ],
          [
            {
              text: '등받이를 손으로 받치고 접이 레버를 당겨 천천히 앞으로 접습니다. 걸리면 멈추고 앞좌석, 헤드레스트, 안전벨트를 살핍니다.',
            },
          ],
        ],
      },
      '8': {
        kind: 'paragraph',
        items: [
          {
            text: '화물칸에 리모트 폴딩 버튼이 있다면 먼저 뒷문 쪽에서 좌석에 짐이나 반려동물이 없는지 확인하세요. 그다음 테일게이트를 열고 버튼을 눌러 등받이를 접습니다. 버튼 위치는 ',
          },
          {
            text: '현대차 안내 그림',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C3N0UE09B.html',
          },
          {
            text: '에 나옵니다.',
          },
        ],
      },
      '9': '등받이를 접기 전과 다시 세운 뒤의 점검 항목입니다.',
      '11': {
        kind: 'paragraph',
        items: [
          {
            text: '긴 상자는 급정차해도 앞으로 밀리지 않게 고정하세요. 앞좌석 등받이보다 높게 쌓았다면 짐을 다시 배치하세요. 접은 등받이 위나 화물칸에는 사람이 타면 안 됩니다.',
          },
        ],
      },
      '12': '가방을 실은 예시입니다. 출발 전에 짐이 움직이지 않도록 고정하세요.',
      '13': {
        kind: 'paragraph',
        items: [
          {
            text: '짐을 내리면 ',
          },
          {
            text: '안전벨트를 등받이 앞으로 빼고 등받이를 세우세요.',
            bold: true,
          },
          {
            text: ' 잠기는 소리가 나면 등받이를 가볍게 앞뒤로 흔들어 확인합니다. 헤드레스트를 탑승자에 맞게 조절하고 벨트가 등받이 뒤에 끼지 않았는지 살펴보세요.',
          },
        ],
      },
    },
  },
  'ioniq5-iccb-portable-charger-current': {
    source: 'b24d41bdab8202d9cca092e1018652b336a5ae2f6cab50cf0c7e8a31af712871',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '콘센트에 적힌 220V는 전압입니다.',
            bold: true,
          },
          {
            text: ' 충전 전류를 고르려면 접지 상태와 회로에 남은 여유 용량을 알아야 합니다. 확인이 어렵다면 낮은 전류로 시험하지 말고 전용 충전기를 이용하세요.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: 'ICCB는 케이블 중간에 제어 박스가 달린 휴대용 충전기입니다. ',
          },
          {
            text: '국내 2025년형 아이오닉 5 ICCB 취급설명서',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C1F0X00PF.html',
          },
          {
            text: '를 기준으로 설명합니다. 해외 장비 사진은 구조를 이해하는 데 참고하고, 호환 여부와 조작법은 보유 장비와 차량의 설명서에서 확인하세요.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '공동 시설에서는 먼저 콘센트 사용 허가를 받으세요. ',
          },
          {
            text: '현대차 충전 안내',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C1E0M40UI.html',
          },
          {
            text: '에 따라 건물 관리자나 전기 전문가에게 전압과 정격 전류, 접지 상태, 회로 용량과 같은 회로에 연결된 기기의 부하를 확인하세요.',
          },
        ],
      },
      '4': '모드 2 충전 방식에서는 전원과 차량 사이에 제어 장치가 있습니다.',
      '5': {
        kind: 'paragraph',
        items: [
          {
            text: '현대차',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/ne1/2025/ko_kr/id23C1EN00KYK.html',
          },
          {
            text: '는 차량에 맞는 순정 휴대용 충전기와 접지된 콘센트를 쓰도록 안내합니다. 케이블이 짧으면 충전 장소를 옮기세요. 멀티탭이나 연장선은 사용하지 마세요.',
          },
        ],
      },
      '7': '유럽형 닛산 리프의 휴대용 충전기입니다. 케이블 중간에 제어 박스가 보입니다.',
      '8': {
        kind: 'paragraph',
        items: [
          {
            text: '전원이 적합하면 ',
          },
          {
            text: '2025년형 차량 설명서',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C1F0X00PF.html',
          },
          {
            text: '에 따라 전류를 고르세요. 전원에 연결한 뒤 제어 박스 버튼을 길게 누릅니다. 숫자가 깜빡이면 버튼을 짧게 눌러 값을 바꾸세요. 원하는 숫자에서 약 10초 기다리면 설정이 끝납니다.',
          },
        ],
      },
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: '표는 현대차가 제시한 설정 예시입니다. 정격 전류가 16A여도 다른 기기의 부하나 접지 상태를 모르면 12A로 설정하지 마세요.',
          },
        ],
      },
      '12': '코스타리카에서 110V 전원으로 BMW i3를 충전하는 모습입니다. 차량 쪽 연결부가 보입니다.',
      '13': {
        kind: 'paragraph',
        items: [
          {
            text: '전류를 설정한 뒤 차량 설명서에 따라 주차하고 시동을 끈 다음 완속 충전구에 연결하세요. 계기판에 충전 시작 대신 대기 안내가 뜨면 ',
          },
          {
            text: '예약 충전 설정',
            href: '/blog/ev-scheduled-charging-settings',
          },
          {
            text: '을 살펴보세요.',
          },
        ],
      },
      '15': {
        kind: 'list',
        rows: [
          [
            {
              text: '충전 중 냄새나 연기가 나면 즉시 충전을 중단하세요. 같은 조건에서 전류만 낮춰 계속 쓰지 마세요.',
            },
          ],
          [
            {
              text: '빨간 고장 표시가 깜빡이면 설명서에 따라 과열이나 누설 전류, 통신 이상 등을 점검하세요. 반복되면 현대차 서비스센터에 점검을 의뢰하세요.',
            },
          ],
          [
            {
              text: '파란 충전 표시가 깜빡이면 제어 장치가 충전 전류를 6A로 제한한 상태일 수 있습니다.',
            },
          ],
        ],
      },
      '16': {
        kind: 'paragraph',
        items: [
          {
            text: '전원 상태 확인, 전류 설정, 계기판의 충전 시작 표시 순으로 점검하세요.',
          },
        ],
      },
    },
    coverCredit: {
      original: '전기차G 자체 제작 · 제조사 화면이 아닌 확인 순서 설명 그래픽',
      text: '전기차G 자체 제작 · 확인 순서 설명 그래픽',
    },
  },
  'ioniq5-n-e-shift-paddle-settings': {
    source: '0a39f989280c091961e9c911e87a86c8fa25ad8032dcc4b8be0fde59502ed59c',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '아이오닉 5 N의 N e-Shift는 모터 출력을 조절해 기어를 바꾸는 느낌을 냅니다.',
            bold: true,
          },
          {
            text: ' 기능을 켜면 패들로 가상 단수를 바꾸게 됩니다. 회생제동 단계와 헷갈린다면 안전한 곳에 정차해 차량 설정과 계기판을 확인하세요.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '2026년 12월 15일 확인한 국내 2025년형 아이오닉 5 N 설명서 기준입니다. 일반 아이오닉 5와 N Line은 제외합니다. 중고차라면 연식과 N 버튼에 저장된 기능도 확인하세요.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '2025년형 아이오닉 5 N',
            href: 'https://ownersmanual.hyundai.com/full_webhelp/ne1n/2025/ko_kr/id2362E07M0Y4.html',
          },
          {
            text: '의 N2 버튼에는 기본으로 N e-Shift가 지정돼 있습니다. 다른 기능이 실행된다면 N 버튼 설정을 확인하세요. EV Ready 상태에서 N 모드의 퍼포먼스 옵션으로도 N e-Shift를 켤 수 있습니다.',
          },
        ],
      },
      '4': '아이오닉 5 N 전용 운전대입니다. N2 버튼에 어떤 기능이 지정됐는지는 차량 설정에 나옵니다.',
      '6': {
        kind: 'paragraph',
        items: [
          {
            text: 'N e-Shift를 켠 채 패들을 당기면 수동 변속으로 바뀝니다. 왼쪽 패들은 가상 단수를 낮추고 오른쪽은 높입니다. 오른쪽 패들을 약 2초 당기면 N e-Shift를 켠 채 자동 변속으로 돌아갑니다. 기능을 완전히 끄려면 설정 메뉴나 지정해 둔 N 버튼을 사용하세요.',
          },
        ],
      },
      '7': '운전대와 계기판입니다. 설정을 바꾼 뒤 계기판의 가상 단수 표시를 확인하세요.',
      '8': {
        kind: 'table',
        rows: [
          ['확인 항목', '2025 아이오닉 5 N 기준'],
          ['N e-Shift 켜기·끄기', '퍼포먼스 옵션 또는 N e-Shift로 지정된 N 버튼'],
          ['수동 가상 변속', '작동 중 왼쪽 패들은 저단, 오른쪽 패들은 고단'],
          [
            '수동에서 자동으로 복귀',
            '오른쪽 패들을 약 2초 당기거나 D로 복귀합니다. N e-Shift는 계속 켜져 있습니다.',
          ],
          ['가상 주행 사운드', '작동 시 N Active Sound+가 Ignition 테마로 자동 활성화됩니다.'],
        ],
      },
      '9': '가상 변속의 수동·자동 전환을 설명한 그림입니다.',
      '11': {
        kind: 'paragraph',
        items: [
          {
            text: '잔량이 적거나 전기차 시스템에 이상이 있으면 기능이 제한될 수 있습니다. 완충 직후와 저잔량 상태, 차체 자세·구동력 제어 중에는 변속감이 약해질 수 있습니다. 런치 컨트롤과의 동시 사용 조건은 설명서에서, 이상 메시지는 안전하게 정차한 뒤 화면에서 확인하세요.',
          },
        ],
      },
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '현대차는 ',
          },
          {
            text: '2025년형 출시 발표',
            href: 'https://www.hyundai-n.com/ko/brand/press/hyundai-2025-ioniq-5-n',
          },
          {
            text: '에서 에코 모드 지원, 다운 쉬프트 메모리, 다운 힐 어시스트를 추가했다고 밝혔습니다. 초기형이나 중고차는 해당 연식의 설명서와 업데이트 이력을 확인하세요.',
          },
        ],
      },
    },
  },
  'kia-ev9-digital-key-phone-registration': {
    source: '8e9af38135077616b5b860661e9af6b23a7cff4c5ac84371c291a66927889b40',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '기존 스마트키를 차 안에 두고 Kia Connect 앱에서 등록을 시작하세요.',
            bold: true,
          },
          {
            text: ' NFC 방식은 스마트폰 안테나를 실내 인증 패드에 맞춰야 합니다. UWB 지원 기기는 차 안에 지니고 있어도 됩니다.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '국내 2025년형 EV9 중 디지털키 2가 적용된 차량 기준입니다. 소프트웨어에 따라 화면 구성이 달라질 수 있으니 ',
          },
          {
            text: '기아 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/MV1/2025/ko_KR/topics/t00506.html',
          },
          {
            text: '와 내 차의 안내를 함께 보세요.',
          },
        ],
      },
      '3': '2023년 전시 차량의 실내입니다. 등록 진행 상황은 내 차의 화면에서 확인하세요.',
      '4': {
        kind: 'paragraph',
        items: [
          {
            text: '먼저 Kia Connect 앱을 설치하고 서비스에 가입하세요. 안전한 곳에 정차한 뒤 스마트키로 차량 전원을 켜고 앱에서 ‘차량 디지털키 설정’을 여세요.',
          },
        ],
      },
      '6': 'EV9의 센터 콘솔입니다. 실내 인증 패드의 정확한 위치는 차량 설명서 그림을 참고하세요.',
      '7': {
        kind: 'table',
        rows: [
          ['등록 상황', '확인할 것'],
          [
            'NFC 방식',
            '휴대폰 기종별 NFC 안테나 위치를 먼저 확인하고 그 부분을 실내 인증 패드에 맞춥니다.',
          ],
          [
            'UWB 지원 스마트폰',
            '등록 중 스마트폰을 패드에 올려놓지 않고 차 안에 지니고 있어도 됩니다.',
          ],
          [
            '등록 중 인식이 끊김',
            'NFC 안테나가 패드에 맞닿았는지 확인합니다. 인식이 약하면 패드 위에서 좌우로 조금 옮겨봅니다.',
          ],
        ],
      },
      '8': {
        kind: 'paragraph',
        items: [
          {
            text: '등록 완료',
            href: 'https://ownersmanual.kia.com/full_webhelp/MV1/2025/ko_KR/topics/t00507.html',
          },
          {
            text: '가 차량 화면에 뜰 때까지 기다리세요. 도중에 화면을 바꾸거나 시동을 끄거나 기어를 바꾸면 등록이 취소될 수 있습니다. NFC 방식이라면 휴대폰을 패드 위에 그대로 두세요.',
          },
        ],
      },
      '10': '전기차G가 정리한 EV9 스마트폰 키 등록 순서입니다.',
      '11': {
        kind: 'list',
        rows: [
          [
            {
              text: '등록이 시작되지 않으면 스마트키가 차량 안에 있는지, Kia Connect 서비스와 지원 기기 조건을 충족하는지 확인하세요.',
            },
          ],
          [
            {
              text: 'NFC 등록이 도중에 끊기면 패드 위 휴대폰 위치와 차량 화면을 확인한 다음 다시 시도하세요.',
            },
          ],
          [
            {
              text: '이미 등록된 키가 보이면 소유자를 먼저 확인하세요. 전체 삭제를 누르면 가족과 공유 중인 키도 지워질 수 있습니다.',
            },
          ],
        ],
      },
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '등록을 마치면 기존 스마트키를 지닌 채 주차 상태에서 스마트폰 키가 제대로 작동하는지 시험해 보세요.',
          },
        ],
      },
    },
  },
  'kia-ev6-climate-infotainment-panel': {
    source: 'f6690eb576649cfe4405cad6688e3da6f2de61c5607ab9c469fddc66cf59d37f',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '온도를 바꾸려는데 오디오 음량이 달라졌다면 전환 버튼을 짧게 눌러 공조 패널을 띄우세요.',
            bold: true,
          },
          {
            text: ' 자주 쓰는 패널로 자동 복귀하려면 같은 버튼을 길게 눌러 기본 모드를 설정하세요.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '2026년 12월 14일에 확인한 ',
          },
          {
            text: '국내 2026년형 EV6 취급설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/CV1/2026/ko_KR/topics/chapter4_25_1.html',
          },
          {
            text: ' 기준입니다. ',
          },
          {
            text: '기아 사양표',
            href: 'https://kwp2.kia.com/kr/vehicles/ev6/price',
          },
          {
            text: '의 명칭은 ‘인포테인먼트/공조 전환 조작계’입니다. 연식이나 업데이트에 따라 버튼 배열이 다를 수 있습니다.',
          },
        ],
      },
      '3': {
        kind: 'paragraph',
        items: [
          {
            text: '전환 버튼은 내비게이션 화면 바로 아래의 가로 조작부에 있습니다. 버튼을 누를 때마다 공조와 인포테인먼트 아이콘이 번갈아 켜집니다. 다이얼을 돌리기 전에 어느 쪽이 켜져 있는지 보세요.',
          },
        ],
      },
      '4': 'EV6 GT-Line 운전석입니다. 큰 화면 아래에 가로로 긴 조작부가 보입니다.',
      '6': {
        kind: 'table',
        rows: [
          ['하고 싶은 일', '버튼 조작', '패널에서 볼 것'],
          ['지금 온도·풍량을 조절', '짧게 눌러 공조로 전환', '공조 아이콘과 온도·풍량 표시'],
          [
            '지금 오디오·내비를 조작',
            '짧게 눌러 인포테인먼트로 전환',
            '인포테인먼트 아이콘과 오디오·내비 조작 표시',
          ],
          [
            '자주 쓰는 쪽으로 다시 돌아오게 설정',
            '길게 눌러 공조 또는 인포테인먼트 선택',
            '다른 쪽을 잠깐 쓴 뒤 기본 패널로 복귀',
          ],
          ['마지막에 쓴 패널 유지', '길게 눌러 끄기 선택', '자동 복귀 해제'],
        ],
      },
      '7': {
        kind: 'paragraph',
        items: [
          {
            text: '공조 패널',
            href: 'https://ownersmanual.kia.com/full_webhelp/CV1/2026/ko_KR/topics/chapter4_25.html',
          },
          {
            text: '에서 온도는 다이얼로, 풍량은 버튼으로 조절합니다. 바람 방향과 앞유리 서리 제거 버튼도 이 패널에 있습니다.',
          },
        ],
      },
      '8': 'EV6 GT-Line의 중앙 조작부입니다. 버튼 위치는 내 차의 표시와 설명서 그림을 대조하세요.',
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: '기본 모드를 공조로 두면 오디오 패널을 쓴 뒤 잠시 후 공조 패널로 돌아옵니다. 기아 설명서에는 정확한 복귀 시간이 적혀 있지 않습니다.',
          },
        ],
      },
      '11': {
        kind: 'paragraph',
        items: [
          {
            text: '‘끄기’를 선택하면 자동 복귀가 해제돼 마지막으로 쓴 패널이 남습니다.',
            bold: true,
          },
          {
            text: ' 에어컨을 끄려면 공조 패널의 ‘공조 기능 끄기’ 버튼을 누르세요.',
          },
        ],
      },
      '12': '전환 버튼을 짧게 누를 때와 길게 누를 때의 차이입니다.',
      '14': {
        kind: 'list',
        rows: [
          [
            {
              text: '안전한 곳에 주차한 뒤, 화면 아래 전환 버튼을 짧게 눌러 공조 아이콘이 켜지는지 확인합니다.',
            },
          ],
          [
            {
              text: '온도 또는 풍량 표시를 확인하고, 다시 짧게 눌러 오디오·내비 조작이 나타나는지 봅니다.',
            },
          ],
          [
            {
              text: '전환 버튼을 길게 눌러 공조, 인포테인먼트, 끄기 중 원하는 항목을 선택합니다.',
            },
          ],
        ],
      },
    },
  },
  'kia-ev3-ipedal-reverse-parking': {
    source: '9680a7c0ff8e4cda461a1e5c8d0b62f36c4700b8ae697dd0a319e309beb1ac49',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '후진 후에는 계기판을 확인하고 브레이크로 속도를 조절하세요. ',
            bold: true,
          },
          {
            text: '기아 EV3 설명서',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00647.html',
          },
          {
            text: '에 따르면 ‘후진 시 i-PEDAL 사용 안 함’을 선택하면 D로 바꾼 뒤 시속 20km 이상에서 아이 페달이 복귀합니다. 주차장에서 복귀를 위해 가속하지 마세요.',
          },
        ],
      },
      '1': {
        kind: 'paragraph',
        items: [
          {
            text: '2026년 12월 14일 확인한 국내 2026년형 기아 EV3(SV1) 설명서 기준입니다. 차종과 소프트웨어에 따라 메뉴와 동작이 다를 수 있습니다.',
          },
        ],
      },
      '3': '국내 전시장에 있는 EV3 어스의 센터 디스플레이와 조작부입니다.',
      '4': {
        kind: 'paragraph',
        items: [
          {
            text: '안전한 곳에 정차한 뒤 중앙 화면에서 ‘Electric Vehicle → 설정 → i-PEDAL’을 여세요. ',
          },
          {
            text: '‘후진 시 i-PEDAL 사용 안 함’을 선택하면 후진할 때 꺼지고, 해제하면 후진 중에도 쓸 수 있습니다.',
            bold: true,
          },
          {
            text: ' 실제 작동 상태는 계기판에서 확인하세요.',
          },
        ],
      },
      '5': '후진 설정에 따른 아이 페달 작동 방식을 비교한 그림입니다.',
      '8': '국내 전시장에 있는 EV3 어스의 운전대와 계기판입니다.',
      '9': {
        kind: 'paragraph',
        items: [
          {
            text: 'EV3의 왼쪽 패들',
            href: 'https://ownersmanual.kia.com/full_webhelp/SV1/2026/ko_KR/topics/t00646.html',
          },
          {
            text: '을 짧게 당기면 회생제동 단계가 바뀌고, 약 1초간 당기면 아이 페달이 켜지거나 꺼집니다. 계기판의 i-PEDAL은 초록색이 작동 가능, 회색이 비활성입니다. 노면에 따라 정지 거리가 달라지므로 필요하면 브레이크를 밟으세요.',
          },
        ],
      },
      '10': {
        kind: 'paragraph',
        items: [
          {
            text: '기아 EV3의 재시동 동작',
            href: 'https://www.hyundaimotorgroup.com/ko/news/CONT0000000000157111',
          },
          {
            text: '은 후진 후 복귀 조건과 다릅니다. 아이 페달이 작동 가능한 상태에서 시동을 껐다 켜면 설정이 유지됩니다. 기존 회생제동이 0단계였다면 1단계로 켜집니다.',
          },
        ],
      },
      '12': {
        kind: 'list',
        rows: [
          [
            {
              text: 'R과 D를 바꿀 때마다 바닥의 경사, 차량 주변, 실제 변속 위치를 우선 확인합니다.',
            },
          ],
          [
            {
              text: '후진한 뒤 D로 바꾸면 아이 페달이 꺼져 있을 수 있습니다. 브레이크로 직접 속도를 줄입니다.',
            },
          ],
          [
            {
              text: '미끄러운 노면에서는 아이 페달을 사용하지 않습니다. 가파른 경사로 등에서 작동이 제한될 수 있으며, 긴급할 때는 브레이크를 사용합니다.',
            },
          ],
        ],
      },
      '13': {
        kind: 'paragraph',
        items: [
          {
            text: '다른 차종과 비교하려면 ',
          },
          {
            text: '아이오닉 6의 회생제동과 아이 페달',
            href: '/blog/ev-regenerative-braking-modes',
          },
          {
            text: '을 참고하세요.',
          },
        ],
      },
    },
  },
  'ev-highway-toll-discount-2027': {
    source: '81ef9ca58ef15cf2899648abf453cfa7cc876fc08f4282220d5468cd07e1a7d2',
    blocks: {
      '0': {
        kind: 'paragraph',
        items: [
          {
            text: '2027년 1월 1일부터 전기차·수소전기차 고속국도 통행료 감면율이 30%에서 20%로 낮아집니다.',
            bold: true,
          },
          {
            text: ' 일반 요금 1만 원 구간의 감면 후 요금은 7천 원에서 8천 원으로 오릅니다. 2026년 12월 13일 ',
          },
          {
            text: '유료도로법 시행령 제8조',
            href: 'https://www.law.go.kr/LSW/lsInfoP.do?efYd=20260728&joNo=000800&lsiSeq=288341',
          },
          {
            text: '와 ',
          },
          {
            text: '한국에너지공단 안내',
            href: 'https://min24.energy.or.kr/xev/contents/benefit',
          },
          {
            text: '를 확인했습니다.',
          },
        ],
      },
      '2': {
        kind: 'paragraph',
        items: [
          {
            text: '법제처 생활법령정보',
            href: 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1404/2-2-1-20/parsed/content.view.html?v=20261208',
          },
          {
            text: '에 따르면 2026년 12월 31일까지는 기본요금의 30%를, 2027년 1월 1일부터 12월 31일까지는 20%를 깎아 줍니다. ',
          },
          {
            text: '감면율이 10%포인트 줄어듭니다.',
            bold: true,
          },
        ],
      },
      '4': '일반 통행료가 두 해 모두 1만 원일 때의 계산입니다.',
      '6': {
        kind: 'paragraph',
        items: [
          {
            text: '한국에너지공단이 안내한 감면 대상은 전기자동차와 수소전기차입니다. 감면 정보가 등록된 전용 전자지불수단으로 결제해야 합니다. 하이브리드와 플러그인 하이브리드의 할인 여부는 별도로 확인하세요.',
          },
        ],
      },
      '7': '배터리 전기차의 예입니다. 할인 등록 여부는 하이패스 단말기 등록 내역에서 확인하세요.',
      '8': {
        kind: 'paragraph',
        items: [
          {
            text: '한 번의 통행에 여러 감면 조건이 겹치면 ',
          },
          {
            text: '가장 높은 감면율 하나만 적용',
            bold: true,
          },
          {
            text: '됩니다. 지자체가 관리하는 유료도로와 터널은 해당 운영기관의 요금표를 확인하세요.',
          },
        ],
      },
      '9': '하이패스 전용 차로의 과거 모습입니다.',
      '11': {
        kind: 'list',
        rows: [
          [
            {
              text: '이용 내역을 확인합니다.',
              bold: true,
            },
            {
              text: ' 통행 날짜와 진입·출구 영업소, 실제 결제액을 적어 두세요.',
            },
          ],
          [
            {
              text: '같은 구간의 일반 통행료와 비교합니다.',
              bold: true,
            },
            {
              text: ' 이용 당시 내 차종의 기본요금에 해당 연도 감면율을 적용해 보세요.',
            },
          ],
          [
            {
              text: '예상보다 많이 냈다면 할인 등록을 확인합니다. ',
              bold: true,
            },
            {
              text: '한국도로공사 단말기 이용안내',
              href: 'https://www.hipass.co.kr/eHiPass/obuFirstInfo.do',
            },
            {
              text: '에서 전기차·수소차 할인 정보 등록 절차를 살펴보세요. 중고차를 인수했다면 ',
            },
            {
              text: '명의변경과 할인 등록',
              href: '/blog/ev-hipass-owner-change-discount',
            },
            {
              text: '도 확인하세요.',
            },
          ],
        ],
      },
      '12': {
        kind: 'paragraph',
        items: [
          {
            text: '연말과 연초에 같은 구간을 이용하면 감면율이 바뀝니다. 두 영수증을 비교할 때는 ',
          },
          {
            text: '통행 날짜, 구간별 일반 요금, 할인 등록 상태',
            bold: true,
          },
          {
            text: '를 함께 보세요.',
          },
        ],
      },
    },
  },
};
