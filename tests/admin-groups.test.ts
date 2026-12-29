import { describe, expect, it } from 'vitest'
import { groupSchema } from '../lib/admin-groups'

const valid = {
  name: '  Evening circle  ',
  description: '  Weekly reflection  ',
  module_id: null,
  max_members: '6',
}

describe('peer circle form boundary', () => {
  it('normalizes text and serializes capacity as a number', () => {
    expect(groupSchema.parse(valid)).toEqual({
      name: 'Evening circle',
      description: 'Weekly reflection',
      module_id: null,
      max_members: 6,
    })
  })
  it('accepts an actual module identifier', () => {
    expect(
      groupSchema.safeParse({
        ...valid,
        module_id: '12345678-1234-4234-8234-123456789012',
      }).success,
    ).toBe(true)
  })
  it.each(['', '   ', 'x'.repeat(121)])(
    'rejects invalid group names',
    (name) => {
      expect(groupSchema.safeParse({ ...valid, name }).success).toBe(false)
    },
  )
  it.each(['', '0', '-2', '2.5', '501', 'not a number'])(
    'rejects invalid capacity %s',
    (max_members) => {
      expect(groupSchema.safeParse({ ...valid, max_members }).success).toBe(
        false,
      )
    },
  )
  it('rejects a display label in place of a module id', () => {
    expect(
      groupSchema.safeParse({ ...valid, module_id: 'Week one' }).success,
    ).toBe(false)
  })
})
