'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function Process() {
  const { process } = useContent()
  return (
    <section className={styles.process}>
      <header>
        <h2 className="type-title">
          {process.title[0]}
          <br />
          {process.title[1]}
        </h2>
        <Link href="/process">
          {siteCopy.nav.process} 보기
          <ArrowRightIcon />
        </Link>
      </header>
      <ol>
        {process.steps.map(({ title, image }, index) => (
          <li key={title}>
            <Link href={`/process#s${index + 1}`}>
              <img
                src={image.thumb ?? image.url}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              <h3 className="type-heading">
                <span>{index + 1}</span>
                {title}
              </h3>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
