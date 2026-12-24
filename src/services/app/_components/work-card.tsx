'use client'

import Link from 'next/link'
import { workLine, type WorkView } from '@/lib/site'
import styles from './work-card.module.css'

/** 전과 후를 나란히 놓는다. 가리키면 세척 후가 더 넓게 열린다. */
export function WorkCard({ work }: { work: WorkView }) {
  return (
    <Link href={`/works/${work.id}`} className={styles.card}>
      <div className={styles.photos}>
        {[work.photos[0], work.photos.at(-1)!].map(({ label, image }) => (
          <span key={image.url}>
            <img
              src={image.url}
              width={image.width}
              height={image.height}
              alt={`${work.title} ${label}`}
              loading="lazy"
            />
          </span>
        ))}
      </div>
      <h3 className="type-heading">{work.title}</h3>
      <p>{workLine(work)}</p>
    </Link>
  )
}
