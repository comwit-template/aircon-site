'use client'

export * from './types'

import { create } from '@comwit/state'
import { pickActions } from './actions/pick'
import { picks } from './model'
import type { PicksActions, PicksState } from './types'

export const usePicks = create<PicksState, PicksActions>(picks, { actions: [pickActions] })
