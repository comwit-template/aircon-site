'use client'

import { siteCopy } from '@/lib/site'
import { PageTitle } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageTitle lines={siteCopy.titles.works} lead={siteCopy.nav.works} />
      <section className="px-(--gutter) pb-[clamp(80px,9vw,160px)]">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
