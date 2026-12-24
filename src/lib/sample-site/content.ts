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
    lead: '일요일 오후처럼 맑은 바람, 분해해서 씻는 에어컨 세척',
    wide: { still: wide('hero-wide-closed'), open: wide('hero-wide-open') },
    tall: { still: tall('hero-tall-closed'), open: tall('hero-tall-open') },
  },
  units: {
    // 종류별 시간은 흔히 안내하는 시간을 참고한 어림값이다. 우리 작업에 맞게 관리자에서 고친다.
    visitMinutes: 30,
    dayMinutes: 480,
    morning: 9,
    afternoon: 13,
    note: '어림한 시간이에요. 가격은 에어컨을 보고 정해요.',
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
    lead: '겉이 아니라 속을 씻어요.',
    cover: {
      title: '먼저 덮어 둡니다',
      body: '에어컨 아래 가구와 바닥에 비닐을 깔고, 물 받을 자리를 만든 뒤에 시작합니다. 세척하는 동안 방을 비우지 않으셔도 됩니다.',
      image: photo('steps-cover'),
    },
    steps: [
      {
        title: '분해',
        body: '커버와 필터, 날개를 차례로 떼어 냅니다. 떼어 낸 순서대로 놓아 두고 안쪽 상태를 함께 봅니다.',
        image: photo('steps-open'),
      },
      {
        title: '세척',
        body: '열교환기와 송풍팬에 세척제를 뿌려 쌓인 먼지를 불립니다. 떼어 낸 부품은 따로 솔로 씻습니다.',
        image: photo('steps-wash'),
      },
      {
        title: '헹굼',
        body: '맑은 물로 세척제가 남지 않게 헹굽니다. 흘러내린 물은 아래에 건 비닐로 모아 받습니다.',
        image: photo('steps-rinse'),
      },
      {
        title: '조립',
        body: '물기를 닦고 말린 뒤 부품을 제자리에 끼웁니다. 나사와 걸쇠가 다 맞았는지 하나씩 살핍니다.',
        image: photo('steps-close'),
      },
      {
        title: '확인',
        body: '전원을 켜서 바람과 물 빠짐, 소리를 함께 확인합니다. 덮어 둔 비닐을 걷고 바닥을 닦으면 끝입니다.',
        image: photo('steps-check'),
      },
    ],
  },
  contact: {
    title: '전화로 물어보셔도 돼요',
    body: '에어컨 종류와 대수를 알려 주세요.',
    image: photo('hero-rest', 1536, 1024),
  },
}

const pick = (counts: Record<string, number>) =>
  Object.entries(counts).map(([id, count]) => ({ id, count }))

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/living-wall */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'living-wall',
    title: '거실 벽걸이, 두 해 만의 세척',
    area: '서울 마포구',
    space: '아파트 거실',
    minutes: 120,
    summary:
      '커버를 여니 열교환기에 먼지가 얇게 덮여 있었습니다. 송풍팬까지 씻고 말린 뒤, 바람이 고르게 나오는지 함께 확인했습니다.',
    picks: pick({ wall: 1 }),
    photos: stages('living-wall'),
    published: true,
  },
  {
    id: 'cafe-four',
    title: '문 열기 전에 마친 카페 천장형',
    area: '서울 성동구',
    space: '카페',
    minutes: 330,
    summary:
      '커피 머신과 테이블을 모두 덮고 두 대를 이어서 씻었습니다. 물은 천장에 건 비닐로 받아 바닥에 흘리지 않았습니다.',
    picks: pick({ 'four-way': 2 }),
    photos: stages('cafe-four'),
    published: true,
  },
  {
    id: 'family-stand',
    title: '스탠드와 벽걸이를 한 번에',
    area: '경기 고양시',
    space: '아파트 거실',
    minutes: 270,
    summary:
      '거실 스탠드를 먼저 씻고 말리는 동안 안방 벽걸이를 열었습니다. 스탠드 아래쪽 송풍팬에 먼지가 가장 많았습니다.',
    picks: pick({ stand: 1, wall: 1 }),
    photos: stages('family-stand'),
    published: true,
  },
  {
    id: 'bedroom-one',
    title: '방마다 달린 천장형 세 대',
    area: '경기 하남시',
    space: '아파트 침실',
    minutes: 300,
    summary:
      '침대를 덮고 천장부터 비닐을 내려 물길을 만들었습니다. 방 하나씩 옮겨 가며 세 대를 하루에 마쳤습니다.',
    picks: pick({ 'one-way': 3 }),
    photos: stages('bedroom-one'),
    published: true,
  },
  {
    id: 'studio-window',
    title: '원룸 창문형, 여름 오기 전에',
    area: '서울 관악구',
    space: '원룸',
    minutes: 120,
    summary:
      '창에서 떼지 않고 앞판만 열어 씻었습니다. 좁고 긴 송풍팬은 덮개를 빼서 따로 헹궜습니다.',
    picks: pick({ window: 1 }),
    photos: stages('studio-window'),
    published: true,
  },
  {
    id: 'office-four',
    title: '방학에 맞춰 씻은 공부방 천장형',
    area: '경기 안양시',
    space: '학원',
    minutes: 480,
    summary:
      '수업이 없는 날 하루를 잡아 교실 세 곳을 돌았습니다. 날개와 흡입구에 낀 먼지를 씻고 둘레 천장까지 닦았습니다.',
    picks: pick({ 'four-way': 3 }),
    photos: stages('office-four'),
    published: true,
  },
]
