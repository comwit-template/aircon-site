'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { toast } from '@/lib/components/ui/toast'
import type { ImageAsset } from '@/lib/image'
import { siteContentSchema, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { UnitRow, type UnitDraft } from './unit-row'

const MAX = 12
const number = (text: string) => (text.trim() ? Number(text) : undefined)
const VISIT = [
  ['visitMinutes', '덮고 치우는 시간 (분)', '방문할 때마다 한 번 더해요.'],
  ['dayMinutes', '하루에 일하는 시간 (분)', '넘으면 며칠에 나눠 간다고 말해요.'],
  ['morning', '오전 시작 (시)', '9시 30분은 9.5로 적어요.'],
  ['afternoon', '오후 시작 (시)', '오후 1시는 13으로 적어요.'],
] as const

/** 손님이 고르는 종류와 한 대에 걸리는 시간. 여기서 바꾸면 첫 화면의 방, 문의, 걸리는 시간이 함께 바뀐다. */
export function UnitsForm({ content }: { content: SiteContent }) {
  const { units } = content
  const [visit, setVisit] = useState(() => ({
    visitMinutes: String(units.visitMinutes),
    dayMinutes: String(units.dayMinutes),
    morning: String(units.morning),
    afternoon: String(units.afternoon),
  }))
  const [note, setNote] = useState(units.note)
  const [room, setRoom] = useState(units.room)
  const [items, setItems] = useState<UnitDraft[]>(() =>
    units.items.map((item) => ({
      ...item,
      width: String(item.width),
      minutes: String(item.minutes),
    })),
  )
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))

  function add(image: ImageAsset) {
    setItems((current) => [
      ...current,
      {
        id: `unit-${crypto.randomUUID().slice(0, 8)}`,
        name: '',
        image,
        spot: 'wall',
        width: '90',
        minutes: '90',
        shown: true,
      },
    ])
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...content,
      units: {
        visitMinutes: number(visit.visitMinutes),
        dayMinutes: number(visit.dayMinutes),
        morning: number(visit.morning),
        afternoon: number(visit.afternoon),
        note,
        room,
        items: items.map((item) => ({
          ...item,
          width: number(item.width),
          minutes: number(item.minutes),
        })),
      },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="에어컨과 시간" action={saveButton} />
      <AdminSection title={`에어컨 종류 ${items.length}`} flush>
        <ul className="divide-y divide-border">
          {items.map((item, index) => (
            <UnitRow
              key={item.id}
              item={item}
              isFirst={index === 0}
              isLast={index === items.length - 1}
              onChange={(change) =>
                setItems((current) =>
                  current.map((other) => (other.id === item.id ? { ...other, ...change } : other)),
                )
              }
              onMove={(step) =>
                setItems((current) => {
                  const next = [...current]
                  next.splice(index + step, 0, ...next.splice(index, 1))
                  return next
                })
              }
              onRemove={() =>
                setItems((current) => current.filter((other) => other.id !== item.id))
              }
            />
          ))}
        </ul>
        {items.length < MAX ? (
          <div className="flex items-center gap-4 border-t border-border p-4 sm:px-6">
            <PhotoField label="새 종류 그림" image={null} className="w-[88px] shrink-0" onChange={add} />
            <p className="text-body-sm text-soft-foreground">
              그림을 넣으면 종류가 생겨요. 배경이 투명한 그림이면 방에 자연스럽게 달려요.
            </p>
          </div>
        ) : null}
      </AdminSection>
      <AdminSection title="방문 시간">
        <div className="grid gap-4 sm:grid-cols-2">
          {VISIT.map(([key, label, helperText]) => (
            <TextField key={key} label={label} helperText={helperText} required>
              <Input
                value={visit[key]}
                inputMode="decimal"
                onChange={(event) => setVisit((now) => ({ ...now, [key]: event.target.value }))}
              />
            </TextField>
          ))}
          <TextField label="시간 아래에 나오는 안내" className="sm:col-span-2" required>
            <Input value={note} maxLength={60} onChange={(event) => setNote(event.target.value)} />
          </TextField>
        </div>
      </AdminSection>
      <AdminSection
        title="에어컨이 달린 방"
        description="천장이 위쪽 4분의 1, 바닥이 아래쪽 5분의 1쯤 보이는 빈 방 사진이 맞아요."
      >
        <div className="grid grid-cols-[1.6fr_1fr] gap-4 sm:max-w-md">
          <PhotoField
            label="넓은 화면의 방"
            image={room.wide}
            onChange={(wide) => setRoom((now) => ({ ...now, wide }))}
          />
          <PhotoField
            label="휴대폰의 방"
            image={room.tall}
            className="[&_button]:aspect-[2/3]"
            onChange={(tall) => setRoom((now) => ({ ...now, tall }))}
          />
        </div>
      </AdminSection>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
