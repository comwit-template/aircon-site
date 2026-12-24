'use client'

import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import type { Unit, UnitPick } from '@/lib/site'
import { cn } from '@/lib/utils'

/** 종류마다 대수를 정한다. */
export function PicksField({
  items,
  picks,
  onChange,
}: {
  items: Unit[]
  picks: UnitPick[]
  onChange(picks: UnitPick[]): void
}) {
  function set(id: string, count: number) {
    const next = Math.min(99, count)
    if (!picks.some((pick) => pick.id === id)) onChange([...picks, { id, count: next }])
    else
      onChange(
        picks.flatMap((pick) => (pick.id !== id ? [pick] : next > 0 ? [{ id, count: next }] : [])),
      )
  }
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {items.map((item) => {
        const count = picks.find(({ id }) => id === item.id)?.count ?? 0
        return (
          <li
            key={item.id}
            className={cn('rounded-control p-2.5 text-center', count ? 'bg-primary-surface' : 'bg-muted')}
          >
            <img
              src={item.image.thumb ?? item.image.url}
              alt=""
              width={item.image.width}
              height={item.image.height}
              className="mx-auto h-12 w-4/5 object-contain object-bottom"
            />
            <p className="mt-1 text-label font-semibold">{item.name}</p>
            <div className="mt-1 flex items-center justify-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${item.name} 줄이기`}
                disabled={!count}
                onClick={() => set(item.id, count - 1)}
              >
                <MinusIcon />
              </Button>
              <span className="w-7 text-body-sm font-bold tabular-nums">{count}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${item.name} 늘리기`}
                onClick={() => set(item.id, count + 1)}
              >
                <PlusIcon />
              </Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
