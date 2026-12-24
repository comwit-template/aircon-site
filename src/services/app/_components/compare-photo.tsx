'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { WorkView } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './photo-pair.module.css'

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/** 밀어서 비교하는 전후 사진. 화살표 키로도 움직인다. 처음 보일 때 바람이 한 번 쓸고 지나간다. */
export function ComparePhoto({
  work,
  className,
}: {
  work: Pick<WorkView, 'title' | 'photos'>
  className?: string
}) {
  const [cut, setCut] = useState<number | null>(null)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.45 },
    )
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  const before = work.photos[0]
  const after = work.photos.at(-1)!
  const value = cut ?? 50

  function follow(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    setCut(clamp(((event.clientX - left) / width) * 100))
  }

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={`${before.label}과 ${after.label} 비교`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      aria-valuetext={`${before.label} 사진 ${Math.round(value)}%`}
      className={cn(styles.pair, styles.compare, className)}
      data-seen={seen}
      data-touched={cut !== null}
      style={cut === null ? undefined : ({ '--cut': `${cut}%` } as CSSProperties)}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
      }}
      onKeyDown={(event) => {
        const step = { ArrowLeft: -6, ArrowDown: -6, ArrowRight: 6, ArrowUp: 6 }[event.key]
        if (!step) return
        event.preventDefault()
        setCut(clamp(value + step))
      }}
    >
      {[after, before].map(({ label, image }) => (
        <img
          key={image.url}
          src={image.url}
          width={image.width}
          height={image.height}
          alt={`${work.title} ${label}`}
          loading="lazy"
          draggable="false"
        />
      ))}
      <span>{before.label}</span>
      <span>{after.label}</span>
      <div className={styles.handle} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  )
}
