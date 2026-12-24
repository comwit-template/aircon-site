import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import { samplePhotos } from '../scripts/seed/site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  known,
  workId,
  workSchema,
} from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
  }
  for (const file of Object.values(samplePhotos()))
    for (const path of [file, file.replace('.webp', '-s.webp')])
      expect(existsSync(path), path).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('사례에 적은 에어컨은 모두 고르는 종류에 있다', () => {
  for (const work of works)
    expect(known(work.picks, content.units.items), work.id).toHaveLength(work.picks.length)
})

it('제거율, 살균, 건강 효과를 말하지 않는다', () => {
  expect(JSON.stringify([content, works])).not.toMatch(
    /\d\s*%|살균|멸균|항균|곰팡이|세균|알레르기|호흡기|비염|건강/,
  )
})

it('세팅 글이 어디서나 줄까지 같고, 채울 빈칸이 있다', () => {
  for (const file of ['README.md', 'AGENTS.md']) {
    // 인용 표시와 들여쓰기만 떼고 비교한다.
    const text = readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, '')
    expect(text, file).toContain(SETUP_PROMPT)
  }
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    picks: [{ id: 'wall', count: 1 }], note: '', area: '서울 마포구', place: '집',
    wantedDate: null, half: '오전', phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
