import { describe, expect, it } from 'vitest'
import {
  currentJourneyModule,
  journeyPercent,
} from '@/lib/portal/learner-journey'

describe('learner dashboard journey', () => {
  it('continues the first unfinished module after non-consecutive completions', () => {
    const modules = [
      { id: 'one', completed: true },
      { id: 'two', completed: false },
      { id: 'three', completed: true },
    ]
    expect(currentJourneyModule(modules)?.id).toBe('two')
    expect(journeyPercent(modules, 50)).toBe(83)
  })
  it('handles empty and fully completed programmes without double-counting partial progress', () => {
    expect(currentJourneyModule([])).toBeUndefined()
    expect(journeyPercent([], 80)).toBe(0)
    expect(journeyPercent([{ completed: true }], 100)).toBe(100)
  })
  it('uses the published module count and bounds partial progress', () => {
    expect(
      journeyPercent([{ completed: true }, { completed: false }], 120)
    ).toBe(100)
    expect(
      journeyPercent([{ completed: true }, { completed: false }], -30)
    ).toBe(50)
  })
})
