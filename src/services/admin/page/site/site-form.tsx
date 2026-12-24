'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { StepList } from './step-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['area', '다니는 지역'],
  ['hours', '전화받는 시간'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const
/** 첫 화면 사진. 같은 자리에서 찍은 두 장이어야 바람이 지나갈 때 자연스럽다. */
const HERO = [
  ['wide', 'still', '넓은 화면 · 처음'],
  ['wide', 'open', '넓은 화면 · 바람이 지나간 뒤'],
  ['tall', 'still', '휴대폰 · 처음'],
  ['tall', 'open', '휴대폰 · 바람이 지나간 뒤'],
] as const
const pair = (value: [string, string], index: 0 | 1, text: string): [string, string] =>
  index ? [value[0], text] : [text, value[1]]

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, process, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'process' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse(draft)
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
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '큰 글씨 둘째 줄' : '큰 글씨 첫째 줄'} required>
              <Input
                value={hero.headline[index]}
                maxLength={14}
                onChange={(event) =>
                  patch('hero', { headline: pair(hero.headline, index, event.target.value) })
                }
              />
            </TextField>
          ))}
          <TextField label="큰 글씨 아래 한 줄" className="sm:col-span-2" required>
            <Input
              value={hero.lead}
              maxLength={40}
              onChange={(event) => patch('hero', { lead: event.target.value })}
            />
          </TextField>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {HERO.map(([screen, moment, label]) => (
            <div key={label}>
              <PhotoField
                label={label}
                image={hero[screen][moment]}
                className="[&_button]:aspect-square"
                onChange={(image) =>
                  patch('hero', { [screen]: { ...hero[screen], [moment]: image } })
                }
              />
              <p className="mt-1.5 text-caption text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={key !== 'email'}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title={siteCopy.nav.process}>
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '홈의 제목 둘째 줄' : '홈의 제목 첫째 줄'} required>
              <Input
                value={process.title[index]}
                maxLength={20}
                onChange={(event) =>
                  patch('process', { title: pair(process.title, index, event.target.value) })
                }
              />
            </TextField>
          ))}
          <TextField label="제목 아래 한 줄" className="sm:col-span-2" required>
            <Input
              value={process.lead}
              maxLength={40}
              onChange={(event) => patch('process', { lead: event.target.value })}
            />
          </TextField>
        </div>
        <div className="grid gap-4 border-b border-border pb-6 sm:grid-cols-[180px_1fr]">
          <PhotoField
            label="시작하기 전"
            image={process.cover.image}
            onChange={(image) => patch('process', { cover: { ...process.cover, image } })}
          />
          <div className="space-y-4">
            <TextField label="시작하기 전 제목" required>
              <Input
                value={process.cover.title}
                maxLength={30}
                onChange={(event) =>
                  patch('process', { cover: { ...process.cover, title: event.target.value } })
                }
              />
            </TextField>
            <TextField label="설명" required>
              <Textarea
                value={process.cover.body}
                maxLength={160}
                onChange={(event) =>
                  patch('process', { cover: { ...process.cover, body: event.target.value } })
                }
              />
            </TextField>
          </div>
        </div>
        <StepList steps={process.steps} onChange={(steps) => patch('process', { steps })} />
      </AdminSection>

      <AdminSection title="전화번호가 크게 나오는 띠">
        <div className="grid gap-4 sm:grid-cols-[180px_1fr_1fr]">
          <PhotoField
            label="배경 사진"
            image={contact.image}
            onChange={(image) => patch('contact', { image })}
          />
          <TextField label="번호 위" required>
            <Input
              value={contact.title}
              maxLength={20}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="번호 아래" required>
            <Input
              value={contact.body}
              maxLength={60}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
