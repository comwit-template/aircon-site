/**
 * 에어컨 고르기의 계산. 고른 대수로 대략 걸리는 시간과 끝나는 때를 어림한다.
 * 가격은 계산하지 않는다. 한 대에 걸리는 시간은 관리자가 정한 어림값이다.
 */
import type { UnitPick } from './index'

export type VisitRule = { visitMinutes: number; dayMinutes: number }

/** 지금 목록에 있는 종류만 남긴다. 관리자가 지운 종류는 조용히 빠진다. */
export const known = <T extends { id: string }>(picks: UnitPick[], items: T[]) =>
  picks.flatMap(({ id, count }) => {
    const item = items.find((candidate) => candidate.id === id)
    return item ? [{ item, count }] : []
  })

export const countOf = (picks: { count: number }[]) =>
  picks.reduce((sum, { count }) => sum + count, 0)

/** 세척 시간에 덮고 치우는 시간을 한 번 더한다. 고른 것이 없으면 0이다. */
export const minutesOf = (lines: { minutes: number; count: number }[], visitMinutes: number) =>
  lines.length ? lines.reduce((sum, { minutes, count }) => sum + minutes * count, visitMinutes) : 0

/** 30분 단위로 올린다. */
const round = (minutes: number) => Math.ceil(minutes / 30 - 1e-9) * 30

/** 사례처럼 이미 걸린 시간. 2시간, 2시간 30분, 45분 */
export function duration(minutes: number): string {
  const [hours, rest] = [Math.floor(minutes / 60), minutes % 60]
  return [hours ? `${hours}시간` : '', rest ? `${rest}분` : ''].filter(Boolean).join(' ')
}

/** 앞으로 걸릴 시간. 하루를 넘기면 며칠로 말한다. */
export function timeAmount(minutes: number, dayMinutes: number): string {
  if (minutes <= 0) return ''
  if (minutes > dayMinutes) return `${Math.ceil(minutes / dayMinutes)}일쯤`
  const half = round(minutes)
  if (half < 60) return '30분쯤'
  return half % 60 ? `${Math.floor(half / 60)}시간 반쯤` : `${half / 60}시간쯤`
}

/** 13.5 → 오후 1시 반 */
export function clock(hour: number): string {
  const whole = Math.floor(hour) % 24
  return `${whole < 12 ? '오전' : '오후'} ${whole % 12 || 12}시${hour % 1 ? ' 반' : ''}`
}

/** 하루 안에 끝나는 일만 끝나는 때를 말한다. */
export function finishLine(minutes: number, dayMinutes: number, startHour: number): string {
  if (minutes <= 0) return ''
  if (minutes > dayMinutes) return '하루에 다 못 끝내요. 날짜를 나눠서 갈게요.'
  return `${clock(startHour)}에 시작하면 ${clock(startHour + round(minutes) / 60)}쯤 끝나요.`
}
