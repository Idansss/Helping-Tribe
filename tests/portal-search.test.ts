import { describe, expect, it } from 'vitest'
import { PORTAL_CONFIG } from '@/components/portal/portal-config'
import { searchPortalPages } from '@/lib/portal/search'
const pages = PORTAL_CONFIG.learner.navigation.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.label })),
)

describe('portal page search', () => {
  it('prioritizes a matching page title', () => {
    expect(searchPortalPages(pages, 'resources')[0].href).toBe(
      '/learner/resources',
    )
    expect(searchPortalPages(pages, 'messages')[0].href).toBe(
      '/learner/messages',
    )
  })
  it('searches group names, descriptions, and plural course queries', () => {
    expect(searchPortalPages(pages, 'library').length).toBeGreaterThan(0)
    expect(
      searchPortalPages(pages, 'courses').some(
        (item) => item.href === '/learner/course/modules',
      ),
    ).toBe(true)
  })
  it('is case-insensitive and handles empty or unmatched queries', () => {
    expect(searchPortalPages(pages, '  JOURNAL  ')[0].href).toBe(
      '/learner/journal/entries',
    )
    expect(searchPortalPages(pages, '')).toHaveLength(8)
    expect(searchPortalPages(pages, 'zz-no-such-page')).toEqual([])
  })
})
