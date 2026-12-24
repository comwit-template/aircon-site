'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, unitSpots, type Unit, type UnitSpot } from '@/lib/site'
import { airButton, useContent, usePicked } from '@/services/app/_components'
import styles from './room.module.css'

const copy = siteCopy.units

/** 방 하나에 종류마다 제자리에 달려 있다. 누르면 바람이 나오고 한 대씩 담긴다. */
export function Room() {
  const { units } = useContent()
  const { lines, count, time, finish, actions } = usePicked()
  const shown = units.items.filter((item) => item.shown)
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <h2 className="type-title">
          {copy.title[0]}
          <br />
          {copy.title[1]}
        </h2>
        <div className={styles.summary} data-picked={count > 0}>
          {count ? (
            <>
              <ul>
                {lines.map(({ item, count: picked }) => (
                  <li key={item.id}>
                    <Button
                      variant="plain"
                      size="none"
                      aria-label={`${item.name} 하나 빼기`}
                      onClick={() => actions.take(item.id)}
                    >
                      <MinusIcon />
                    </Button>
                    {item.name} {picked}
                    {copy.unit}
                  </li>
                ))}
              </ul>
              <div role="status">
                <span>{copy.time}</span>
                <strong>{time}</strong>
                <p>{finish('오전')}</p>
              </div>
              <div className={styles.actions}>
                <Link href="/contact" className={airButton()}>
                  {copy.ask}
                  <ArrowRightIcon />
                </Link>
                <Button variant="plain" size="none" className={styles.clear} onClick={actions.clear}>
                  {copy.clear}
                </Button>
              </div>
              <p className={styles.note}>{units.note}</p>
            </>
          ) : (
            <p className="type-heading">{copy.invite}</p>
          )}
        </div>
      </div>
      <div className={styles.room}>
        <picture>
          <source media="(max-width: 900px)" srcSet={units.room.tall.url} />
          <img
            src={units.room.wide.url}
            width={units.room.wide.width}
            height={units.room.wide.height}
            alt=""
            loading="lazy"
          />
        </picture>
        {(Object.keys(unitSpots) as UnitSpot[]).map((spot) => (
          <ul key={spot} className={styles[spot]}>
            {shown
              .filter((item) => item.spot === spot)
              .map((item) => (
                <UnitButton
                  key={item.id}
                  item={item}
                  count={lines.find((line) => line.item.id === item.id)?.count ?? 0}
                  onAdd={() => actions.add(item.id)}
                />
              ))}
          </ul>
        ))}
      </div>
    </section>
  )
}

function UnitButton({ item, count, onAdd }: { item: Unit; count: number; onAdd(): void }) {
  return (
    <li style={{ '--width': item.width } as CSSProperties}>
      <Button
        variant="plain"
        size="none"
        className={styles.unit}
        data-picked={count > 0}
        aria-label={`${item.name} 담기${count ? `, 지금 ${count}대` : ''}`}
        onClick={onAdd}
      >
        <span className={styles.figure}>
          <img
            src={item.image.url}
            width={item.image.width}
            height={item.image.height}
            alt=""
            loading="lazy"
            draggable="false"
          />
          {count ? (
            <span key={count} className={styles.blow} aria-hidden="true">
              <svg className="size-full" viewBox="0 0 100 70" fill="none">
                <path d="M16 0C8 22 24 34 14 66" />
                <path d="M39 0c-8 24 8 36-2 70" />
                <path d="M62 0c-8 24 8 36-2 70" />
                <path d="M85 0c-8 22 8 34-2 66" />
              </svg>
            </span>
          ) : null}
        </span>
        <span className={styles.name}>
          {item.name}
          <b aria-hidden="true">{count || <PlusIcon />}</b>
        </span>
      </Button>
    </li>
  )
}
