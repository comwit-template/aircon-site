'use client'

import type { CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 글자 크기를 1로 봤을 때 이름의 대강 폭. 한글은 넓고 빈칸은 좁다. */
const widthOf = (name: string) =>
  [...name].reduce((sum, letter) => sum + (/[가-힣]/.test(letter) ? 0.94 : letter === ' ' ? 0.24 : 0.6), 0)

export function Footer() {
  const pathname = usePathname()
  const { company, contact } = useContent()
  return (
    <footer>
      {/* 예약 문의 화면에는 전화번호가 이미 크게 있다. */}
      {pathname === '/contact' ? null : (
        <div className={styles.call}>
          <img
            src={contact.image.url}
            alt=""
            width={contact.image.width}
            height={contact.image.height}
            loading="lazy"
          />
          <div>
            <h2 className="type-heading">{contact.title}</h2>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
            <p className="type-body text-ink-soft">
              {contact.body}
              <br />
              {company.hours}
            </p>
          </div>
        </div>
      )}
      <p
        className={styles.wordmark}
        style={{ '--letters': widthOf(company.name) } as CSSProperties}
      >
        {company.name}
      </p>
      <div className={styles.footer}>
        <p>{company.area}</p>
        <address>
          <p>
            <span>대표 {company.owner}</span>
            <span>사업자등록번호 {company.businessNumber}</span>
          </p>
          <p>
            <span>{company.address}</span>
            {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
          </p>
          {sampleSite ? (
            <small>업체 정보와 세척 사례는 견본이고, 사진은 AI로 만들었어요.</small>
          ) : null}
        </address>
      </div>
    </footer>
  )
}
