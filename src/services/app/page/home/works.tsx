'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, workLine } from '@/lib/site'
import { airButton, ComparePhoto, Title } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

/** 한 곳을 크게 비교하고, 옆의 이름을 눌러 다른 곳으로 바꾼다. */
export function Works() {
  const [active, setActive] = useState(0)
  const work = useWork((state) => ({ list: state.list.suspend({ page: 1, limit: 4 }) }))
  const { items } = work.list.data
  const shown = items[active] ?? items[0]
  if (!shown) return null
  return (
    <section className={styles.works}>
      <ComparePhoto key={shown.id} work={shown} />
      <div>
        <Title lines={siteCopy.titles.works} lead={siteCopy.nav.works} />
        <ul>
          {items.map((item, index) => (
            <li key={item.id}>
              <Button
                variant="plain"
                size="none"
                aria-pressed={item === shown}
                onClick={() => setActive(index)}
              >
                <strong className="type-heading">{item.title}</strong>
                <span>{workLine(item)}</span>
              </Button>
            </li>
          ))}
        </ul>
        <Link href="/works" className={airButton({ tone: 'line' })}>
          사례 모두 보기
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
