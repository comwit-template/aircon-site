import type { ImageAsset } from '@/lib/image'
import type { SiteContent, Unit, WorkInput } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 세척 사례는 모두 지어낸 예시이고 사진과 그림은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, width = 1448, height = 1086): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const wide = (name: string) => photo(name, 1586, 992)
const tall = (name: string) => photo(name, 1024, 1536)
const stages = (place: string) => [
  { label: '세척 전', image: photo(`${place}-before`) },
  { label: '세척 중', image: photo(`${place}-during`) },
  { label: '세척 후', image: photo(`${place}-after`) },
]

/** 그림 크기(px), 방 그림에서 보이는 폭(cm), 한 대에 걸리는 어림 시간(분). */
const unit = (
  id: string,
  name: string,
  spot: Unit['spot'],
  [width, height]: [number, number],
  across: number,
  minutes: number,
): Unit => ({
  id,
  name,
  image: { url: `/site/units/${id}.webp`, width, height, thumb: `/site/units/${id}-s.webp` },
  spot,
  width: across,
  minutes,
  shown: true,
})

export const content: SiteContent = {
  company: {
    name: 'SUNDAY AIR',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00',
    area: '서울 · 경기',
    hours: '월–토 오전 9시–오후 6시',
  },
  hero: {
    headline: ['Feels like', 'Sunday'],
    lead: '에어컨 분해 세척',
    wide: { still: wide('hero-wide-closed'), open: wide('hero-wide-open') },
    tall: { still: tall('hero-tall-closed'), open: tall('hero-tall-open') },
  },
  units: {
    // 종류별 시간은 흔히 안내하는 시간을 참고한 어림값이다. 우리 작업에 맞게 관리자에서 고친다.
    visitMinutes: 30,
    dayMinutes: 480,
    morning: 9,
    afternoon: 13,
    note: '작업 시간은 현장 상황에 따라 달라질 수 있습니다. 세척 비용은 에어컨 상태를 확인한 뒤 안내합니다.',
    room: { wide: wide('room-wide'), tall: tall('room-tall') },
    items: [
      unit('wall', '벽걸이', 'wall', [900, 288], 104, 90),
      unit('stand', '스탠드', 'floor', [213, 900], 38, 150),
      unit('one-way', '천장 1방향', 'ceiling', [900, 179], 126, 90),
      unit('four-way', '천장 4방향', 'ceiling', [900, 356], 112, 150),
      unit('window', '창문형', 'wall', [797, 900], 74, 90),
    ],
  },
  process: {
    title: ['Clean from', 'the inside'],
    lead: '열교환기와 송풍팬까지 씻습니다.',
    cover: {
      title: '가구와 바닥 보호',
      body: '에어컨 아래 가구와 바닥을 비닐로 덮고 세척수를 받을 곳을 마련합니다. 세척하는 동안 방을 비우지 않으셔도 됩니다.',
      image: photo('steps-cover'),
    },
    steps: [
      {
        title: '분해',
        body: '커버와 필터, 날개를 차례로 분리하고 에어컨 내부 상태를 함께 확인합니다.',
        image: photo('steps-open'),
      },
      {
        title: '세척',
        body: '열교환기와 송풍팬에 세척제를 뿌려 쌓인 먼지를 불립니다. 분리한 부품은 솔로 닦습니다.',
        image: photo('steps-wash'),
      },
      {
        title: '헹굼',
        body: '세척제가 남지 않도록 깨끗한 물로 헹굽니다. 세척수는 에어컨 아래에 설치한 비닐로 받습니다.',
        image: photo('steps-rinse'),
      },
      {
        title: '조립',
        body: '물기를 닦고 말린 뒤 부품을 제자리에 끼웁니다. 나사와 걸쇠가 단단히 맞물렸는지 확인합니다.',
        image: photo('steps-close'),
      },
      {
        title: '작동 점검',
        body: '전원을 켜고 바람과 작동 소리, 배수 상태를 함께 확인합니다. 점검 후에는 비닐을 걷고 바닥을 닦습니다.',
        image: photo('steps-check'),
      },
    ],
  },
  contact: {
    title: '전화 상담',
    body: '방문 지역과 에어컨 기종, 대수를 알려 주세요.',
    image: photo('hero-rest', 1536, 1024),
  },
}

const pick = (counts: Record<string, number>) =>
  Object.entries(counts).map(([id, count]) => ({ id, count }))

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/living-wall */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'living-wall',
    title: '거실 벽걸이 에어컨 내부 세척',
    area: '서울 마포구',
    space: '아파트 거실',
    minutes: 120,
    summary:
      '열교환기에 쌓인 먼지를 씻어 내고 송풍팬을 세척합니다. 건조 후에는 바람이 고르게 나오는지 확인합니다.',
    picks: pick({ wall: 1 }),
    photos: stages('living-wall'),
    published: true,
  },
  {
    id: 'cafe-four',
    title: '카페 천장형 4방향 2대',
    area: '서울 성동구',
    space: '카페',
    minutes: 330,
    summary:
      '커피 머신과 테이블을 덮고 천장형 에어컨 두 대를 차례로 세척합니다. 세척수는 천장에 고정한 비닐로 받습니다.',
    picks: pick({ 'four-way': 2 }),
    photos: stages('cafe-four'),
    published: true,
  },
  {
    id: 'family-stand',
    title: '거실 스탠드와 안방 벽걸이',
    area: '경기 고양시',
    space: '아파트 거실',
    minutes: 270,
    summary:
      '거실 스탠드의 하단 송풍팬까지 세척하고 부품을 말리는 동안 안방 벽걸이를 분해합니다.',
    picks: pick({ stand: 1, wall: 1 }),
    photos: stages('family-stand'),
    published: true,
  },
  {
    id: 'bedroom-one',
    title: '침실 천장형 1방향 3대',
    area: '경기 하남시',
    space: '아파트 침실',
    minutes: 300,
    summary:
      '침대에 물이 튀지 않도록 덮개를 씌우고 천장에서부터 비닐로 물길을 만듭니다. 방마다 한 대씩 차례로 세척합니다.',
    picks: pick({ 'one-way': 3 }),
    photos: stages('bedroom-one'),
    published: true,
  },
  {
    id: 'studio-window',
    title: '원룸 창문형 에어컨 세척',
    area: '서울 관악구',
    space: '원룸',
    minutes: 120,
    summary:
      '본체는 창에 고정한 채 앞판을 열어 세척합니다. 좁고 긴 송풍팬은 덮개를 분리해 따로 헹굽니다.',
    picks: pick({ window: 1 }),
    photos: stages('studio-window'),
    published: true,
  },
  {
    id: 'office-four',
    title: '학원 교실 세 곳의 천장형 에어컨',
    area: '경기 안양시',
    space: '학원',
    minutes: 480,
    summary:
      '수업이 없는 날 교실 세 곳을 차례로 작업합니다. 날개와 흡입구에 낀 먼지를 씻어 내고 에어컨 주변 천장도 닦습니다.',
    picks: pick({ 'four-way': 3 }),
    photos: stages('office-four'),
    published: true,
  },
]
