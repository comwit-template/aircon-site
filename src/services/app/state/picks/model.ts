import { model } from '@comwit/state'
import type { PicksState } from './types'

export const picks = model<PicksState>({ picks: [] })
