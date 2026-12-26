'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { duration, known, siteCopy, workLine } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { airButton, ComparePhoto, useContent } from '@/services/app/_components'
import { usePicks } from '@/services/app/state/picks'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const router = useRouter()
  const { units } = useContent()
  const picked = usePicks((state) => ({ actions: state.actions }))
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />

  const between = item.photos.slice(1, -1)
  const lines = known(item.picks, units.items)
  return (
    <article>
      <header className={styles.head}>
        <Link href="/works">
          <ArrowLeftIcon />
          {siteCopy.nav.works}
        </Link>
        <h1 className="type-subtitle">{item.title}</h1>
        <p>{workLine(item)}</p>
      </header>
      <ComparePhoto work={item} className={styles.photo} />
      <section className={styles.body}>
        <p className="type-heading">{item.summary}</p>
        <div>
          <dl>
            {lines.map(({ item: unit, count }) => (
              <div key={unit.id}>
                <dt>
                  <img
                    src={unit.image.thumb ?? unit.image.url}
                    width={unit.image.width}
                    height={unit.image.height}
                    alt=""
                  />
                  {unit.name}
                </dt>
                <dd>
                  {count}
                  {siteCopy.units.unit}
                </dd>
              </div>
            ))}
            <div>
              <dt>{siteCopy.work.minutes}</dt>
              <dd>{duration(item.minutes)}</dd>
            </div>
          </dl>
          {lines.length ? (
            <Button
              variant="plain"
              size="none"
              className={`${airButton()} mt-8 max-[900px]:w-full`}
              onClick={() => {
                picked.actions.put(lines.map(({ item: unit, count }) => ({ id: unit.id, count })))
                router.push('/contact')
              }}
            >
              같은 기종과 대수로 문의하기
              <ArrowRightIcon />
            </Button>
          ) : null}
        </div>
      </section>
      {between.map(({ label, image }) => (
        <figure key={image.url} className={styles.between}>
          <img
            src={image.url}
            alt={`${item.title} ${label}`}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-[12vw]">
      <h1 className="type-subtitle">세척 사례를 찾을 수 없습니다.</h1>
      <Link href="/works" className={`${airButton()} mt-[1.6em]`}>
        {siteCopy.nav.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.head}>
        <div className="mt-11 h-[clamp(38px,4.5vw,78px)] w-3/5 bg-sky" />
        <div className="mt-4 h-6 w-2/5 bg-sky" />
      </div>
      <div className={`${styles.photo} bg-sky`} />
    </div>
  )
}
