'use client'

import { duration, siteCopy } from '@/lib/site'
import { PageTitle, Title, useContent } from '@/services/app/_components'
import styles from './process.module.css'

export default function ProcessPage() {
  const { process, units } = useContent()
  const { cover, steps } = process
  return (
    <>
      <PageTitle lines={siteCopy.titles.process} lead={siteCopy.nav.process} />
      <section className={styles.cover}>
        <img
          src={cover.image.url}
          alt={cover.title}
          width={cover.image.width}
          height={cover.image.height}
          fetchPriority="high"
        />
        <div>
          <h2 className="type-subtitle">{cover.title}</h2>
          <p className="type-body">{cover.body}</p>
        </div>
      </section>
      <ol className={styles.steps}>
        {steps.map(({ title, body, image }, index) => (
          <li key={title} id={`s${index + 1}`}>
            <div>
              <span aria-hidden="true">{index + 1}</span>
              <h2 className="type-subtitle">{title}</h2>
              <p className="type-body">{body}</p>
            </div>
            <img
              src={image.url}
              alt={title}
              width={image.width}
              height={image.height}
              loading="lazy"
            />
          </li>
        ))}
      </ol>
      <section className={styles.times}>
        <Title lines={siteCopy.titles.times} lead={siteCopy.units.each} />
        <div>
          <ul>
            {units.items
              .filter((item) => item.shown)
              .map((item) => (
                <li key={item.id}>
                  <img
                    src={item.image.thumb ?? item.image.url}
                    alt=""
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                  />
                  <span className="type-heading">{item.name}</span>
                  <span className="type-heading">{duration(item.minutes)}</span>
                </li>
              ))}
          </ul>
          <p>
            {units.visitMinutes
              ? `방문할 때마다 덮고 치우는 시간이 ${duration(units.visitMinutes)}쯤 더 걸려요. `
              : ''}
            {units.note}
          </p>
        </div>
      </section>
    </>
  )
}
