'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { ImageAsset } from '@/lib/image'
import { siteCopy } from '@/lib/site'
import { airButton, useContent } from '@/services/app/_components'
import styles from './hero.module.css'

/**
 * 같은 자리에서 찍은 두 장을 겹쳐 둔다. 날개가 닫힌 거실 위로 바람이 한 번 지나가면
 * 날개가 열리고 커튼이 날리는 사진으로 바뀐다. 두 장을 다 받은 뒤에 시작한다.
 */
export function Hero() {
  const { company, hero } = useContent()
  const [ready, setReady] = useState(false)
  return (
    <section className={styles.hero} data-ready={ready}>
      <Photo wide={hero.wide.still} tall={hero.tall.still} />
      <div className={styles.sweep}>
        <div>
          <Photo wide={hero.wide.open} tall={hero.tall.open} onReady={() => setReady(true)} />
        </div>
      </div>
      <svg className={styles.wind} viewBox="0 0 900 420" fill="none" aria-hidden="true">
        <path d="M20 150C200 70 330 250 520 170S760 110 880 150" />
        <path d="M80 230c150-70 260 90 430 20s210-60 330-20" />
        <path d="M0 300c190-80 300 80 480 10s230-60 360-10" />
      </svg>
      <div className={styles.words}>
        <h1 className="type-hero">
          <span>{hero.headline[0]}</span>
          <span>{hero.headline[1]}</span>
        </h1>
        <p>
          {hero.lead}
          <span>{company.area}</span>
        </p>
        <Link href="/contact" className={airButton()}>
          {siteCopy.nav.contact}
        </Link>
      </div>
    </section>
  )
}

function Photo({
  wide,
  tall,
  onReady,
}: {
  wide: ImageAsset
  tall: ImageAsset
  onReady?: () => void
}) {
  return (
    <picture>
      <source media="(max-width: 900px)" srcSet={tall.url} width={tall.width} height={tall.height} />
      <img
        // 화면이 살아나기 전에 이미 받은 사진은 load 가 다시 오지 않는다.
        ref={(img) => {
          if (img?.complete) onReady?.()
        }}
        src={wide.url}
        width={wide.width}
        height={wide.height}
        alt=""
        fetchPriority="high"
        onLoad={onReady}
      />
    </picture>
  )
}
