/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 에어컨 종류, 세척 사례처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    process: '세척 과정',
    works: '세척 전후',
    contact: '예약 문의',
  },
  /** 화면의 큰 제목. 영어는 여기와 업체 이름에만 쓰고, 뜻은 바로 아래에 한국어로 적는다. */
  titles: {
    units: ["What's in", 'your room?'],
    works: ['Before', '& after'],
    process: ['Process'],
    times: ['How long', 'it takes'],
    contact: ['Book', 'a visit'],
  },
  /** 사례 사진의 단계. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['세척 전', '세척 중', '세척 후'],
  before: '전',
  after: '후',
  units: {
    /** 제목 아래에 나오는 말. */
    lead: '우리 집 에어컨 고르기',
    invite: '있는 것을 눌러 담아 보세요.',
    each: '한 대에 걸리는 시간',
    unit: '대',
    time: '걸리는 시간',
    ask: '이대로 예약 문의',
    clear: '비우기',
  },
  work: {
    minutes: '걸린 시간',
    picks: '세척한 에어컨',
  },
  form: {
    picks: { label: '에어컨' },
    note: { label: '더 알려 주실 것', placeholder: '예: 천장이 높아요, 2in1 제품이에요' },
    area: { label: '지역', placeholder: '예: 서울 마포구' },
    place: { label: '설치된 곳', options: ['집', '가게', '사무실', '학원 · 학교', '그 밖'] },
    date: { label: '원하는 날짜', unknown: '아직 안 정했어요' },
    half: { label: '시간대', options: ['오전', '오후', '상관없어요'] },
    photos: { label: '에어컨 사진', hint: '모델 이름이 보이면 준비하기 좋아요. 5장까지 넣을 수 있어요.' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '연락처, 지역, 설치된 곳, 고른 에어컨, 원하는 날짜, 사진'],
      ['쓰는 곳', '예약 상담과 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
