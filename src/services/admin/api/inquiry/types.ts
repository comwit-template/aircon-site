import type { ImageAsset } from '@/lib/image'
import type { InquiryStatus, InquiryUnits } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminInquiryAPI {
  findAll: (filter: InquiryFilter, pageable: PageRequest) => Promise<InquiryList>
  setStatus: (id: string, status: InquiryStatus) => Promise<void>
  /** 문의와 올린 사진을 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type InquiryFilter = { status: InquiryStatus | null }
export type InquiryList = Pageable<InquiryItem> & { counts: Record<InquiryStatus, number> }
export type InquiryItem = {
  id: string
  area: string
  place: string
  /** 문의한 순간의 에어컨. 이름과 시간은 나중에 바뀌지 않는다. */
  lines: InquiryUnits['lines']
  /** 벽걸이 2대, 스탠드 1대 */
  unitLabel: string
  /** 3시간 반쯤. 고른 것이 없으면 빈 글자. */
  timeLabel: string
  note: string
  /** 1월 5일 (화) · 오전 */
  dateLabel: string
  phone: string
  photos: ImageAsset[]
  status: InquiryStatus
  /** 3시간 전 */
  createdLabel: string
  /** 2026. 12. 24. 13:05 */
  createdAtLabel: string
}
