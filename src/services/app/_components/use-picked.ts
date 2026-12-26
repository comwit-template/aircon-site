'use client'

import { useSyncExternalStore } from 'react'
import { countOf, finishLine, known, minutesOf, timeAmount, type InquiryInput, type UnitPick } from '@/lib/site'
import { usePicks } from '@/services/app/state/picks'
import { useContent } from './use-content'

const never = () => () => {}

/** 고른 에어컨과 걸리는 시간. 보낸 문의를 다시 보여 줄 때는 그때 고른 것을 넘긴다. */
export function usePicked(sent?: UnitPick[]) {
  const { units } = useContent()
  const state = usePicks((s) => ({ picks: s.picks, actions: s.actions }))
  // 화면 조각마다 서버가 그린 모습과 맞춘 뒤에 이 탭에 남은 것을 보여 준다.
  const hydrated = useSyncExternalStore(never, () => true, () => false)
  const lines = known(sent ?? (hydrated ? state.picks : []), units.items)
  const minutes = minutesOf(
    lines.map(({ item, count }) => ({ minutes: item.minutes, count })),
    units.visitMinutes,
  )
  return {
    lines,
    picks: lines.map(({ item, count }): UnitPick => ({ id: item.id, count })),
    count: countOf(lines),
    /** 약 3시간 30분 */
    time: timeAmount(minutes, units.dayMinutes),
    /** 고른 시간대에 시작하면 언제 끝나는지. 상관없다고 했으면 말하지 않는다. */
    finish: (half: InquiryInput['half'] | '') =>
      half === '오전' || half === '오후'
        ? finishLine(minutes, units.dayMinutes, half === '오전' ? units.morning : units.afternoon)
        : '',
    actions: state.actions,
  }
}
