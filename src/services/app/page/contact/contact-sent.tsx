'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, siteCopy, unitLine } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { airButton, usePicked } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form, units: words } = siteCopy

export function ContactSent({
  sent,
  onReset,
}: {
  sent: SentInquiry
  onReset(): void
}) {
  const { lines, time } = usePicked(sent.picks)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    [form.picks.label, unitLine(lines.map(({ item, count }) => ({ name: item.name, count })))],
    [words.time, time],
    [form.note.label, sent.note],
    [form.area.label, sent.area],
    [form.place.label, sent.place],
    [form.date.label, sent.wantedDate ? dayLabel(sent.wantedDate) : form.date.unknown],
    [form.half.label, sent.half],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    [form.phone.label, sent.phone],
  ].filter(([, value]) => value)
  return (
    <section>
      <h2 ref={title} tabIndex={-1} className="type-subtitle outline-none">
        {sampleSite ? '문의 내용 확인' : '예약 문의를 접수했습니다.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '입력한 내용은 이 브라우저에만 남습니다. 업체에 문의나 사진을 보내지 않았으며 예약도 확정되지 않았습니다.'
          : '아직 예약이 확정되지 않았습니다. 입력하신 번호로 연락드려 방문 일정을 조율합니다.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[16px] text-destructive-strong">
          사진 {sent.failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 통화할 때 알려 주세요.'}
        </p>
      ) : null}
      <dl className="mt-10 border-t border-ink text-[16px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-hairline py-4">
            <dt className="shrink-0 text-ink-soft">{label}</dt>
            <dd className="min-w-0 text-right wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${airButton({ tone: 'line' })} mt-9`}
        onClick={onReset}
      >
        새 문의 작성
      </Button>
    </section>
  )
}
