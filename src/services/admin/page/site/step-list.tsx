'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Step = SiteContent['process']['steps'][number]
const MAX = 8

/** 세척 과정의 단계. 적은 순서대로 번호가 붙는다. */
export function StepList({ steps, onChange }: { steps: Step[]; onChange(steps: Step[]): void }) {
  const replace = (index: number, change: Partial<Step>) =>
    onChange(steps.map((step, i) => (i === index ? { ...step, ...change } : step)))
  return (
    <>
      <div className="divide-y divide-border">
        {steps.map((step, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={step.title || `${index + 1}번째 단계`}
              image={step.image}
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label={`${index + 1}단계 이름`} required>
                <Input
                  value={step.title}
                  maxLength={12}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={step.body}
                  maxLength={160}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              {steps.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(steps.filter((_, i) => i !== index))}
                >
                  이 단계 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {steps.length < MAX ? (
        <Button
          variant="outline"
          onClick={() => onChange([...steps, { title: '', body: '', image: steps[0].image }])}
        >
          단계 추가
        </Button>
      ) : null}
    </>
  )
}
