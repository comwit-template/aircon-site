'use client'

import { useState } from 'react'
import { siteCopy, type InquiryInput } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { Title, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import { VisitTime } from './visit-time'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company } = useContent()
  const [half, setHalf] = useState<InquiryInput['half'] | ''>('')
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  return (
    <div className={styles.page}>
      <header>
        <div>
          <Title as="h1" lines={siteCopy.titles.contact} lead={siteCopy.nav.contact} />
          {!inquiry.sent ? (
            <p>
              {sampleSite
                ? '입력한 내용은 이 브라우저에만 저장합니다. 실제 문의 접수나 예약은 불가능합니다.'
                : '방문 희망일을 알려 주세요. 상담 후 방문 일정을 확정합니다.'}
            </p>
          ) : null}
          <p>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
            <span>{company.hours}</span>
          </p>
        </div>
        <VisitTime half={inquiry.sent?.half ?? half} sent={inquiry.sent?.picks} />
      </header>
      {inquiry.sent ? (
        <ContactSent
          sent={inquiry.sent}
          onReset={() => {
            setHalf('')
            inquiry.actions.reset()
          }}
        />
      ) : (
        <ContactForm half={half} onHalfChange={setHalf} />
      )}
    </div>
  )
}
