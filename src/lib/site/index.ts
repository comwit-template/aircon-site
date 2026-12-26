import { z } from 'zod'
import { siteCopy } from './copy'

export { siteCopy } from './copy'
export * from './units'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const staged = z.object({ label: line(12), image: photoSchema })

const itemId = z.string().regex(/^[a-z0-9-]{1,40}$/)
const pickSchema = z.object({ id: itemId, count: z.number().int().min(1).max(99) })
/** 고른 에어컨과 대수. */
export type UnitPick = z.infer<typeof pickSchema>
const picks = (max: number) =>
  z
    .array(pickSchema)
    .max(max)
    .refine((list) => new Set(list.map(({ id }) => id)).size === list.length)

/** 방 그림에서 에어컨이 달리는 자리. */
export const unitSpots = { ceiling: '천장', wall: '벽', floor: '바닥' } as const
export type UnitSpot = keyof typeof unitSpots
const spotIds = Object.keys(unitSpots) as [UnitSpot, ...UnitSpot[]]

const minutes = (what: string, max: number) =>
  z
    .number(`${what}을 숫자로 적어 주세요.`)
    .int(`${what}은 분 단위의 정수로 적어 주세요.`)
    .min(0, `${what}은 0분부터 적어 주세요.`)
    .max(max, `${what}은 ${max}분까지 쓸 수 있어요.`)
const hour = z.number('시작 시각을 적어 주세요.').min(0, '시각은 0시부터예요.').max(23.5, '시각은 23시 30분까지예요.')

export const unitSchema = z.object({
  id: itemId,
  name: line(10),
  /** 배경이 투명한 그림. */
  image: photoSchema,
  spot: z.enum(spotIds),
  /** 방 그림에서 보이는 폭(cm). 다른 에어컨과 견준 크기만 맞으면 된다. */
  width: z.number('폭을 적어 주세요.').min(10, '폭은 10cm부터 적어 주세요.').max(240, '폭은 240cm까지 쓸 수 있어요.'),
  /** 한 대를 세척하는 데 걸리는 어림 시간(분). */
  minutes: minutes('한 대 세척 시간', 600).min(10, '한 대 세척 시간은 10분부터 적어 주세요.'),
  /** 끄면 고르는 목록에서 빠진다. 사례와 지난 문의에는 남는다. */
  shown: z.boolean(),
})
export type Unit = z.infer<typeof unitSchema>

/** 같은 자리에서 찍은 두 장. 바람이 지나가며 앞 장이 뒷 장으로 바뀐다. */
const breeze = z.object({ still: photoSchema, open: photoSchema })

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 다니는 지역. 첫 화면과 맨 아래에 나온다. */
    area: line(40),
    /** 전화받는 시간. */
    hours: line(40),
  }),
  hero: z.object({
    /** 첫 화면의 큰 글씨 두 줄. */
    headline: z.tuple([line(14), line(14)]),
    lead: line(40),
    /** 넓은 화면과 휴대폰에 쓰는 사진. */
    wide: breeze,
    tall: breeze,
  }),
  /** 우리 집 에어컨 고르기: 종류, 한 대에 걸리는 시간, 방문 시각. */
  units: z.object({
    /** 바닥을 덮고 끝나고 치우는 시간. 방문마다 한 번 더한다. */
    visitMinutes: minutes('덮고 치우는 시간', 300),
    /** 하루에 일하는 시간. 넘으면 며칠에 나눠 간다고 말한다. */
    dayMinutes: minutes('하루에 일하는 시간', 1440).min(60, '하루에 일하는 시간은 60분부터 적어 주세요.'),
    morning: hour,
    afternoon: hour,
    note: line(60),
    room: z.object({ wide: photoSchema, tall: photoSchema }),
    items: z
      .array(unitSchema)
      .min(1, '에어컨 종류가 하나는 있어야 해요.')
      .max(12, '에어컨 종류는 12개까지 넣을 수 있어요.')
      .refine((items) => new Set(items.map(({ id }) => id)).size === items.length, '같은 종류가 두 번 있어요.')
      .refine((items) => items.some(({ shown }) => shown), '보이는 종류가 하나는 있어야 해요.'),
  }),
  process: z.object({
    title: z.tuple([line(20), line(20)]),
    /** 제목 아래의 한 줄. */
    lead: line(40),
    /** 시작하기 전에 덮어 두는 것. */
    cover: z.object({ title: line(30), body: line(160), image: photoSchema }),
    steps: z
      .array(z.object({ title: line(12), body: line(160), image: photoSchema }))
      .min(1)
      .max(8),
  }),
  contact: z.object({ title: line(20), body: line(60), image: photoSchema }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  area: line(20),
  space: line(12),
  /** 걸린 시간(분). */
  minutes: z.number('걸린 시간을 적어 주세요.').int().positive('걸린 시간을 적어 주세요.').max(9999),
  summary: line(300),
  /** 세척한 에어컨. 손님이 그대로 담아 문의할 수 있다. */
  picks: picks(12).min(1, '세척한 에어컨을 하나 이상 골라 주세요.'),
  photos: z.array(staged).min(2, '전과 후 사진이 한 장씩은 있어야 해요.').max(8),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 목록에 쓰는 한 줄. 예: 서울 마포구 · 아파트 거실 */
export const workLine = (work: { area: string; space: string }) => [work.area, work.space].join(' · ')
/** 벽걸이 2대, 스탠드 1대 */
export const unitLine = (lines: { name: string; count: number }[]) =>
  lines.map(({ name, count }) => `${name} ${count}${siteCopy.units.unit}`).join(', ')

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 2026-01-05 */
const day = z.iso.date('방문 희망일을 선택하거나 날짜 미정을 눌러 주세요.')

export const inquirySchema = z
  .object({
    picks: picks(12),
    /** 목록에 없는 에어컨이나 현장 사정. */
    note: z.string().trim().max(200, '200자까지 쓸 수 있어요.'),
    area: z.string().trim().min(2, '지역을 적어 주세요.').max(60, '60자까지 쓸 수 있어요.'),
    place: z.enum(siteCopy.form.place.options, '설치 장소를 선택해 주세요.'),
    /** null 은 아직 정하지 않았다는 답이다. */
    wantedDate: day.nullable(),
    half: z.enum(siteCopy.form.half.options, '희망 시간대를 선택해 주세요.'),
    phone: z
      .string()
      .transform(formatPhone)
      .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
    agreed: z.literal(true, '온라인 문의에는 개인정보 수집·이용 동의가 필요합니다.'),
  })
  .refine(({ picks, note }) => Boolean(picks?.length || note), {
    path: ['picks'],
    error: '기종을 선택하거나 아래에 설명을 적어 주세요.',
    when: () => true,
  })
export type InquiryInput = z.infer<typeof inquirySchema>

/** 문의가 들어온 순간의 에어컨. 나중에 관리자가 종류를 고쳐도 문의는 그대로 남는다. */
export type InquiryUnits = {
  visitMinutes: number
  dayMinutes: number
  lines: { id: string; name: string; image: string; minutes: number; count: number }[]
}

/** 1월 5일 (화) */
export function dayLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = '일월화수목금토'[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
  return `${month}월 ${day}일 (${weekday})`
}

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
