import { describe, expect, it } from 'vitest'
import {
  chooseGreeting,
  formatGreeting,
  GREETINGS,
  greetingPeriod,
} from '@/lib/portal/greetings'

describe('local-time greetings', () => {
  it.each([
    [0, 'late-night'],
    [4, 'late-night'],
    [5, 'early'],
    [7, 'early'],
    [8, 'morning'],
    [11, 'morning'],
    [12, 'afternoon'],
    [16, 'afternoon'],
    [17, 'evening'],
    [20, 'evening'],
    [21, 'night'],
    [23, 'night'],
  ] as const)('uses the correct period at %s:00', (hour, period) => {
    expect(greetingPeriod(hour)).toBe(period)
  })
  it('avoids the recently displayed greetings without rotating during a visit', () => {
    const recent = GREETINGS.morning.slice(0, 6)
    expect(recent).not.toContain(chooseGreeting('morning', recent, () => 0))
  })
  it('still avoids an immediate repeat if the whole period has been seen', () => {
    const recent = [...GREETINGS.night]
    expect(chooseGreeting('night', recent, () => 0.99)).not.toBe(recent.at(-1))
  })
  it('uses the first name and provides a friendly fallback', () => {
    expect(formatGreeting('Good morning, {name}.', '  Abass Ibrahim ')).toBe(
      'Good morning, Abass.',
    )
    expect(formatGreeting('Hello, {name}.', '')).toBe('Hello, there.')
  })
})
