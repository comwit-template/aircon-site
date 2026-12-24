import { action } from '@comwit/state'
import type { UnitPick } from '@/lib/site'
import { keepPicks, keptPicks } from '@/lib/site/kept-picks'
import { picks } from '../model'
import type { PicksActions } from '../types'

/** 한 종류는 99대까지. 문의가 받는 대수와 같다. */
const LIMIT = 99

export const pickActions = action<PicksActions>(({ state }) => {
  class PickActions {
    private model = state(picks)

    private set(next: UnitPick[]) {
      this.model.picks = next
      keepPicks(next)
    }

    add(id: string) {
      const found = this.model.picks.some((pick) => pick.id === id)
      this.set(
        found
          ? this.model.picks.map((pick) =>
              pick.id === id ? { id, count: Math.min(LIMIT, pick.count + 1) } : pick,
            )
          : [...this.model.picks, { id, count: 1 }],
      )
    }
    take(id: string) {
      this.set(
        this.model.picks.flatMap((pick) =>
          pick.id !== id ? [pick] : pick.count > 1 ? [{ id, count: pick.count - 1 }] : [],
        ),
      )
    }
    put(next: UnitPick[]) {
      this.set(next)
    }
    clear() {
      this.set([])
    }
    restore() {
      if (!this.model.picks.length) this.model.picks = keptPicks()
    }
  }
  return new PickActions()
})
