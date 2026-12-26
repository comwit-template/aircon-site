import { expect, it } from 'vitest'
import { clock, countOf, duration, finishLine, known, minutesOf, timeAmount } from '@/lib/site'

// 업체마다 바꾸는 견본에 기대지 않는다.
const items = [
  { id: 'wall', minutes: 90 },
  { id: 'stand', minutes: 150 },
]
const [visitMinutes, dayMinutes, morning, afternoon] = [30, 480, 9, 13]
const minutes = (counts: Record<string, number>) =>
  minutesOf(
    known(
      Object.entries(counts).map(([id, count]) => ({ id, count })),
      items,
    ).map(({ item, count }) => ({ minutes: item.minutes, count })),
    visitMinutes,
  )

it('세척 시간에 덮고 치우는 시간을 한 번만 더한다', () => {
  expect(minutes({})).toBe(0)
  expect(timeAmount(minutes({ wall: 2 }), dayMinutes)).toBe('약 3시간 30분')
  expect(minutes({ wall: 1 })).toBe(120)
  expect(minutes({ wall: 2, stand: 1 })).toBe(360)
  // 관리자가 지운 종류는 조용히 빠진다.
  expect(minutes({ spaceship: 3 })).toBe(0)
  expect(countOf([{ count: 2 }, { count: 3 }])).toBe(5)
})

it('걸릴 시간을 30분 단위로 올려 말하고, 하루를 넘기면 날로 말한다', () => {
  const say = (value: number) => timeAmount(value, dayMinutes)
  expect(say(0)).toBe('')
  expect(say(20)).toBe('약 30분')
  expect(say(60)).toBe('약 1시간')
  expect(say(61)).toBe('약 1시간 30분')
  expect(say(120)).toBe('약 2시간')
  expect(say(480)).toBe('약 8시간')
  expect(say(481)).toBe('약 2일')
  expect(say(960)).toBe('약 2일')
})

it('시작하는 때에 맞춰 끝나는 때를 말한다', () => {
  expect(clock(0)).toBe('오전 12시')
  expect(clock(9.5)).toBe('오전 9시 반')
  expect(clock(12)).toBe('오후 12시')
  expect(clock(13.5)).toBe('오후 1시 반')
  expect(finishLine(minutes({ wall: 1 }), dayMinutes, morning)).toBe(
    '오전 9시에 시작하면 오전 11시쯤 끝납니다.',
  )
  expect(finishLine(minutes({ stand: 1, wall: 1 }), dayMinutes, afternoon)).toBe(
    '오후 1시에 시작하면 오후 5시 반쯤 끝납니다.',
  )
  expect(finishLine(481, dayMinutes, morning)).toContain('여러 날')
  expect(finishLine(0, dayMinutes, morning)).toBe('')
})

it('걸린 시간을 읽는 말로 바꾼다', () => {
  expect(duration(45)).toBe('45분')
  expect(duration(120)).toBe('2시간')
  expect(duration(270)).toBe('4시간 30분')
})
