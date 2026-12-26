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
    contact: ['Get in', 'touch'],
  },
  /** 사례 사진의 단계. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['세척 전', '세척 중', '세척 후'],
  before: '전',
  after: '후',
  units: {
    /** 제목 아래에 나오는 말. */
    check: '세척 시간 확인',
    invite: '세척할 에어컨 그림을 대수만큼 눌러 주세요.',
    each: '기종별 예상 세척 시간 · 1대 기준',
    unit: '대',
    time: '예상 작업 시간',
    ask: '이대로 예약 문의',
    clear: '비우기',
  },
  work: {
    minutes: '실제 작업 시간',
    picks: '세척한 에어컨',
  },
  form: {
    picks: { label: '에어컨 기종과 대수' },
    note: { label: '기종 설명 및 요청 사항', placeholder: '기종을 모르면 설치 형태를 적어 주세요.' },
    area: { label: '방문 지역', placeholder: '예: 서울 마포구' },
    place: { label: '설치 장소', options: ['집', '가게', '사무실', '학원 · 학교', '그 밖'] },
    date: { label: '방문 희망일', unknown: '날짜 미정' },
    half: { label: '희망 시간대', options: ['오전', '오후', '상관없어요'] },
    photos: { label: '에어컨 사진(선택)', hint: '모델명이 보이는 사진을 첨부해 주세요. 최대 5장까지 선택할 수 있습니다.' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집·이용에 동의합니다',
    rows: [
      ['수집 항목', '연락처, 방문 지역, 설치 장소, 기종과 대수, 요청 사항, 방문 희망일과 시간대, 첨부 사진'],
      ['이용 목적', '예약 상담과 방문 일정 안내'],
      ['보관 기간', '상담 종료 후 최대 1년'],
    ],
    note: '동의하지 않으셔도 전화로 문의할 수 있습니다.',
  },
} as const
