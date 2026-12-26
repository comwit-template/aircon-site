'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { DatePicker } from '@/lib/components/ui/date-picker'
import { TextField } from '@/lib/components/ui/text-field'
import { kstToday } from '@/lib/kst'
import { formatPhone, inquirySchema, siteCopy, type InquiryInput } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { airButton, PickedLines, useContent, usePicked } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices, choice } from './choices'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { VisitTime } from './visit-time'
import styles from './contact.module.css'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['picks', 'note', 'area', 'place', 'wantedDate', 'half', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'h-14 rounded-none border border-[#9db0bf] bg-paper px-4 text-[17px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field =
  'gap-3! [&_label]:text-[17px] [&_label]:font-medium [&_p]:text-[15px] [&_p]:font-normal'

export function ContactForm({
  half,
  onHalfChange,
}: {
  half: InquiryInput['half'] | ''
  onHalfChange(half: InquiryInput['half']): void
}) {
  const { units } = useContent()
  const { picks } = usePicked()
  const [note, setNote] = useState('')
  const [area, setArea] = useState('')
  const [place, setPlace] = useState('')
  const [wantedDate, setWantedDate] = useState('')
  const [dateUnknown, setDateUnknown] = useState(false)
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      picks,
      note,
      area,
      place,
      wantedDate: dateUnknown ? null : wantedDate,
      half,
      phone,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid content-start gap-11">
      <FieldGroup name="picks" label={form.picks.label} error={picks.length ? undefined : errors.picks}>
        <PickedLines items={units.items.filter((item) => item.shown)} />
        <VisitTime half={half} className={styles.inline} />
      </FieldGroup>

      <div id="field-note">
        <TextField label={form.note.label} error={errors.note} className={field}>
          <Input
            className={inputLook}
            value={note}
            maxLength={200}
            placeholder={form.note.placeholder}
            onChange={(event) => {
              setNote(event.target.value)
              clear('note')
              clear('picks')
            }}
          />
        </TextField>
      </div>

      <div id="field-area">
        <TextField label={form.area.label} error={errors.area} className={field}>
          <Input
            className={inputLook}
            value={area}
            placeholder={form.area.placeholder}
            autoComplete="address-level2"
            onChange={(event) => {
              setArea(event.target.value)
              clear('area')
            }}
          />
        </TextField>
      </div>

      <FieldGroup name="place" label={form.place.label} error={errors.place}>
        <Choices
          options={form.place.options}
          value={place}
          onChange={(value) => {
            setPlace(value)
            clear('place')
          }}
        />
      </FieldGroup>

      <FieldGroup name="wantedDate" label={form.date.label} error={errors.wantedDate}>
        <div className="flex flex-wrap gap-2">
          <DatePicker
            className={cn(inputLook, 'w-[230px] max-[480px]:w-[178px]')}
            value={dateUnknown ? '' : wantedDate}
            min={kstToday()}
            triggerProps={{ 'aria-label': form.date.label }}
            onChange={(value) => {
              setWantedDate(value)
              setDateUnknown(false)
              clear('wantedDate')
            }}
          />
          <Button
            variant="plain"
            size="none"
            aria-pressed={dateUnknown}
            className={choice}
            onClick={() => {
              setDateUnknown(!dateUnknown)
              clear('wantedDate')
            }}
          >
            {form.date.unknown}
          </Button>
        </div>
      </FieldGroup>

      <FieldGroup name="half" label={form.half.label} error={errors.half}>
        <Choices
          options={form.half.options}
          value={half}
          onChange={(value) => {
            onHalfChange(value as InquiryInput['half'])
            clear('half')
          }}
        />
      </FieldGroup>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-phone">
        <TextField label={form.phone.label} error={errors.phone} className={field}>
          <Input
            type="tel"
            className={inputLook}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => {
              setPhone(formatPhone(event.target.value))
              clear('phone')
            }}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t border-ink pt-6">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px] font-medium">
          <Checkbox
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              clear('agreed')
            }}
            className="size-6 rounded-none border-[#7f95a6] bg-paper"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-ink-soft">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0 text-ink">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[15px] text-ink-soft">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-3 text-[15px] text-ink-soft">
            문의 내용은 이 브라우저에만 저장합니다. 사진을 업로드하거나 업체에 문의를 보내지 않습니다.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(airButton(), 'h-16 w-full text-[18px]')}
        >
          {sampleSite
            ? inquiry.isSending ? '확인 중…' : '문의 내용 확인'
            : inquiry.isSending ? '보내는 중…' : '예약 문의 보내기'}
        </Button>
      </div>
    </form>
  )
}
