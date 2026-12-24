'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon, PhoneIcon } from '@comwit/ui/icons'
import { siteCopy, unitLine } from '@/lib/site'
import { airButton, useContent, usePicked } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화와 문의. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  const { count } = usePicked()
  const isContact = pathname === '/contact'
  return (
    <div className={styles.dock} data-only={isContact ? 'call' : undefined}>
      <a
        href={`tel:${company.phone}`}
        className={airButton({ tone: 'line' })}
        aria-label={`${company.phone}로 전화하기`}
      >
        <PhoneIcon />
        {isContact ? company.phone : null}
      </a>
      {isContact ? null : (
        <Link href="/contact" className={airButton()}>
          {siteCopy.nav.contact}
          {count ? <b aria-label={`고른 에어컨 ${count}대`}>{count}</b> : null}
        </Link>
      )}
    </div>
  )
}

/** 넓은 화면에서 고른 것을 들고 다니는 막대. 홈과 문의에는 이미 고른 것이 보인다. */
export function CarryBar() {
  const pathname = usePathname()
  const { count, lines, time } = usePicked()
  if (!count || pathname === '/' || pathname === '/contact') return null
  return (
    <div className={styles.carry}>
      <p>
        {unitLine(lines.map(({ item, count: units }) => ({ name: item.name, count: units })))}
        <strong>{time}</strong>
      </p>
      <Link href="/contact" className={airButton()}>
        {siteCopy.units.ask}
        <ArrowRightIcon />
      </Link>
    </div>
  )
}
