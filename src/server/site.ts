import 'server-only'
import { dayLabel, known, minutesOf, siteCopy, timeAmount, unitLine, type InquiryInput, type InquiryUnits, type SiteContent, type WorkView } from '@/lib/site'
import type { Inquiry, Work } from '@/server/repository'

/** DB 행에서 화면에 필요한 것만 고른다. 고객 화면과 관리자가 함께 쓴다. */
export const presentWork = ({
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  deletedAt: _deletedAt,
  ...work
}: Work): WorkView => work

/** 고른 에어컨의 이름과 세척 시간을 문의에 남긴다. 시간은 손님이 보낸 값을 쓰지 않는다. */
export const inquiryUnits = (
  picks: InquiryInput['picks'],
  { items, visitMinutes, dayMinutes }: SiteContent['units'],
): InquiryUnits => ({
  visitMinutes,
  dayMinutes,
  lines: known(picks, items).map(({ item, count }) => ({
    id: item.id,
    name: item.name,
    image: item.image.thumb ?? item.image.url,
    minutes: item.minutes,
    count,
  })),
})

/** 문의 사진은 문의마다 다른 폴더에 둔다. */
export const inquiryPhotoPath = (id: string) => `inquiries/${id}`

/** 관리자 목록과 상세에서 읽는 말로 바꾼다. */
export function presentUnits({ units, note, wantedDate, half }: Pick<Inquiry, 'units' | 'note' | 'wantedDate' | 'half'>) {
  const { lines, visitMinutes, dayMinutes } = units
  return {
    lines,
    note,
    unitLabel: unitLine(lines) || note,
    timeLabel: timeAmount(minutesOf(lines, visitMinutes), dayMinutes),
    dateLabel: `${wantedDate ? dayLabel(wantedDate) : siteCopy.form.date.unknown} · ${half}`,
  }
}
