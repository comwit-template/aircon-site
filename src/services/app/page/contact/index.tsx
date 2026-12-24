'use client'

import { useState } from 'react'
import { siteCopy, type InquiryInput } from '@/lib/site'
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
