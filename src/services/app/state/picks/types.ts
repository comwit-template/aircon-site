import type { UnitPick } from '@/lib/site'

export type PicksState = {
  /** 고른 에어컨과 대수. 누른 순서대로 놓인다. */
  picks: UnitPick[]
}
export type PicksActions = {
  add(id: string): void
  take(id: string): void
  /** 사례의 에어컨을 통째로 담는다. */
  put(picks: UnitPick[]): void
  clear(): void
  /** 이 탭에서 고르던 것을 새로고침한 뒤에도 이어 간다. */
  restore(): void
}
