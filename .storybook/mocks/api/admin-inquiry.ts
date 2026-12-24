import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { known, minutesOf, timeAmount, unitLine, type InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const photosOf = (id: string) =>
  sampleData.works.find((work) => work.id === id)!.photos.slice(0, 1).map((photo) => photo.image)

// 연락처는 모두 자리표시다. 서버와 같은 함수로 문장을 만들 수 없어(server-only) 여기서 적는다.
const { items, visitMinutes, dayMinutes } = sampleData.content.units
const row = (
  id: string,
  status: InquiryStatus,
  counts: Record<string, number>,
  [area, place, dateLabel]: [string, string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
  note = '',
): InquiryItem => {
  const lines = known(
    Object.entries(counts).map(([item, count]) => ({ id: item, count })),
    items,
  ).map(({ item, count }) => ({
    id: item.id, name: item.name, image: item.image.thumb!, minutes: item.minutes, count,
  }))
  return {
    id, status, area, place, dateLabel, createdLabel, createdAtLabel, photos, note, lines,
    unitLabel: unitLine(lines) || note,
    timeLabel: timeAmount(minutesOf(lines, visitMinutes), dayMinutes),
    phone: '010-0000-0000',
  }
}
const samples = (): InquiryItem[] => [
  row('1', 'new', { wall: 2, stand: 1 }, ['서울 마포구', '집', '1월 5일 (화) · 오전'], '12분 전', '2026. 12. 24. 10:18', photosOf('living-wall'), '스탠드는 거실 창 옆에 있어요.'),
  row('2', 'new', { 'four-way': 2 }, ['서울 성동구', '가게', '1월 7일 (목) · 오전'], '2시간 전', '2026. 12. 24. 08:31', photosOf('cafe-four'), '문 열기 전에 끝났으면 해요.'),
  row('3', 'new', {}, ['경기 안양시', '사무실', '아직 안 정했어요 · 상관없어요'], '어제', '2026. 12. 23. 19:02', [], '이동식 에어컨 한 대'),
  row('4', 'talking', { 'one-way': 3 }, ['경기 하남시', '집', '1월 8일 (금) · 오전'], '어제', '2026. 12. 23. 11:40', photosOf('bedroom-one')),
  row('5', 'talking', { 'four-way': 5 }, ['경기 안양시', '학원 · 학교', '1월 11일 (월) · 상관없어요'], '3일 전', '2026. 12. 21. 15:27', photosOf('office-four')),
  row('6', 'done', { window: 1 }, ['서울 관악구', '집', '12월 19일 (토) · 오후'], '1주 전', '2026. 12. 16. 14:05', photosOf('studio-window')),
  row('7', 'done', { stand: 1, wall: 1 }, ['경기 고양시', '집', '12월 11일 (금) · 오전'], '2주 전', '2026. 12. 9. 09:52', photosOf('family-stand')),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
