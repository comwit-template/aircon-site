'use client'

import { siteCopy, type InquiryInput, type UnitPick } from '@/lib/site'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { useContent, usePicked } from '@/services/app/_components'
import styles from './contact.module.css'

/** 고른 만큼 걸리는 시간. 넓은 화면에서는 옆에 머물고, 휴대폰에서는 고르는 칸 아래에 놓인다. */
export function VisitTime({
  half,
  sent,
  className,
}: {
  half: InquiryInput['half'] | ''
  sent?: UnitPick[]
  className?: string
}) {
  const { units, process } = useContent()
  const { time, finish } = usePicked(sent)
  // 고르기 전에는 넓은 화면의 빈자리에 마지막 단계 사진을 둔다.
  if (!time) return className ? null : <StepPhoto {...process.steps.at(-1)!.image} />
  return (
    <div role="status" className={cn(styles.time, className)}>
      <span>{siteCopy.units.time}{units.visitMinutes ? ' · 준비 및 정리 포함' : ''}</span>
      <strong>{time}</strong>
      <p>{finish(half)}</p>
      <small>{units.note}</small>
    </div>
  )
}

function StepPhoto({ url, width, height }: ImageAsset) {
  return <img className={styles.waiting} src={url} width={width} height={height} alt="" />
}
