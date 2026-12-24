'use client'

import { ArrowDownIcon, ArrowUpIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Switch } from '@/lib/components/ui/switch'
import { unitSpots, type Unit, type UnitSpot } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

/** 숫자는 적는 동안 글자로 둔다. 저장할 때 확인한다. */
export type UnitDraft = Omit<Unit, 'width' | 'minutes'> & { width: string; minutes: string }
const NUMBERS = [
  ['minutes', '한 대 시간(분)'],
  ['width', '그림 폭(cm)'],
] as const
const SPOTS = Object.entries(unitSpots).map(([value, label]) => ({
  label,
  value: value as UnitSpot,
}))

export function UnitRow({
  item,
  isFirst,
  isLast,
  onChange,
  onMove,
  onRemove,
}: {
  item: UnitDraft
  isFirst: boolean
  isLast: boolean
  onChange(change: Partial<UnitDraft>): void
  onMove(step: -1 | 1): void
  onRemove(): void
}) {
  const name = item.name || '새 종류'
  return (
    <li className="grid grid-cols-[88px_1fr] items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-6">
      <PhotoField
        label={name}
        image={item.image}
        className="[&_img]:object-contain [&_img]:p-2"
        onChange={(image) => onChange({ image })}
      />
      <div className="flex flex-wrap items-center justify-end gap-1 sm:flex-nowrap">
        <Input
          className="max-sm:w-full"
          aria-label={`${name} 이름`}
          value={item.name}
          maxLength={10}
          placeholder="이름"
          onChange={(event) => onChange({ name: event.target.value })}
        />
        <Switch
          className="mx-2"
          aria-label={`${name} 보이기`}
          checked={item.shown}
          onCheckedChange={(shown) => onChange({ shown })}
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${name} 위로`}
          disabled={isFirst}
          onClick={() => onMove(-1)}
        >
          <ArrowUpIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${name} 아래로`}
          disabled={isLast}
          onClick={() => onMove(1)}
        >
          <ArrowDownIcon />
        </Button>
        <Button variant="ghost" size="icon" aria-label={`${name} 지우기`} onClick={onRemove}>
          <Trash2Icon />
        </Button>
      </div>
      <div className="col-span-2 grid grid-cols-2 items-end gap-3 sm:col-span-1 sm:col-start-2 sm:grid-cols-[130px_130px_1fr]">
        {NUMBERS.map(([key, label]) => (
          <label key={key} className="text-caption font-medium text-muted-foreground">
            {label}
            <Input
              className="mt-1"
              aria-label={`${name} ${label}`}
              value={item[key]}
              inputMode="numeric"
              onChange={(event) => onChange({ [key]: event.target.value })}
            />
          </label>
        ))}
        <SegmentedControl<UnitSpot>
          aria-label={`${name} 자리`}
          className="max-sm:col-span-2"
          value={item.spot}
          onValueChange={(spot) => onChange({ spot })}
          options={SPOTS}
        />
      </div>
    </li>
  )
}
