import type { UnitPick } from './index'

/** 고르던 에어컨을 이 탭에만 남긴다. 저장을 막은 브라우저나 미리보기 창에서도 고르기는 되게 오류를 삼킨다. */
const KEY = 'site:picks'

export function keepPicks(picks: UnitPick[]) {
  try {
    if (picks.length) sessionStorage.setItem(KEY, JSON.stringify(picks))
    else sessionStorage.removeItem(KEY)
  } catch {
    // 새로고침하면 다시 골라야 할 뿐이다.
  }
}

const isPick = (value: unknown): value is UnitPick => {
  const pick = value as UnitPick | null
  return typeof pick?.id === 'string' && Number.isInteger(pick.count) && pick.count > 0
}

export function keptPicks(): UnitPick[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isPick) : []
  } catch {
    return []
  }
}
