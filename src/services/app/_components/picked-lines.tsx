'use client'

import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type Unit } from '@/lib/site'
import { cn } from '@/lib/utils'
import { usePicked } from './use-picked'

const step =
  'size-11 rounded-full text-ink transition-colors hover:bg-sky-deep focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-[18px] [&_svg]:stroke-[1.5]'

/** 종류마다 대수를 더하고 뺀다. */
export function PickedLines({ items, className }: { items: Unit[]; className?: string }) {
  const { picks, actions } = usePicked()
  return (
    <ul className={cn('border-t border-hairline', className)}>
      {items.map((item) => {
        const count = picks.find(({ id }) => id === item.id)?.count ?? 0
        return (
          <li
            key={item.id}
            className="flex min-h-[68px] items-center gap-4 border-b border-hairline py-2"
          >
            <img
              src={item.image.thumb ?? item.image.url}
              width={item.image.width}
              height={item.image.height}
              alt=""
              className="h-11 w-16 shrink-0 object-contain drop-shadow-[0_2px_3px_#17324a2e]"
            />
            <span className="flex-1 text-[17px]">{item.name}</span>
            <span className="flex items-center">
              <Button
                variant="plain"
                size="none"
                className={cn(step, !count && 'invisible')}
                aria-label={`${item.name} 하나 빼기`}
                onClick={() => actions.take(item.id)}
              >
                <MinusIcon />
              </Button>
              <span
                className={cn(
                  'min-w-8 text-center font-air text-[22px] font-light tabular-nums',
                  !count && 'text-ink-soft/60',
                )}
              >
                {count}
                <span className="sr-only">{siteCopy.units.unit}</span>
              </span>
              <Button
                variant="plain"
                size="none"
                className={step}
                aria-label={`${item.name} 하나 담기`}
                onClick={() => actions.add(item.id)}
              >
                <PlusIcon />
              </Button>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
