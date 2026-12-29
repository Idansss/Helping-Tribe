import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { CURRICULUM_MODULES } from '@/lib/brand/site-config'
import { FAQS } from '@/lib/brand/faq'

vi.mock('@/components/landing/learning-room/LearningRoomControls', () => ({
  LearningRoomNav: () =>
    React.createElement('nav', { 'aria-label': 'Navigation fixture' }),
  ReflectionNote: () => React.createElement('div', null, 'Reflection fixture'),
}))

vi.mock('@/components/json-ld', () => ({ JsonLd: () => null }))

import { LearningRoomLanding } from '@/components/landing/learning-room/LearningRoomLanding'

describe('public landing content contract', () => {
  const markup = renderToStaticMarkup(React.createElement(LearningRoomLanding))
  const text = markup.replace(/&amp;/g, '&').replace(/&#x27;/g, "'")

  it('keeps every curriculum title and FAQ in the server-rendered document', () => {
    for (const module of CURRICULUM_MODULES)
      expect(text).toContain(module.title)
    for (const faq of FAQS) expect(text).toContain(faq.question)
    expect(markup.match(/class="lr-week"/g)).toHaveLength(9)
  })

  it('preserves public destinations and anchors without adding a form', () => {
    for (const route of [
      '/apply',
      '/apply/resume',
      '/student/login',
      '/mentor-login',
      '/staff/login',
      '/contact',
      '/privacy',
      '/terms',
      'mailto:helpingtribe@blakmoh.com',
      'tel:+2347030052021',
    ])
      expect(markup).toContain(`href="${route}"`)
    for (const id of [
      'main-content',
      'hero-heading',
      'about',
      'faculty',
      'curriculum',
      'experience',
      'experience-detail',
      'enrollment',
      'faq',
    ])
      expect(markup).toContain(`id="${id}"`)
    expect(markup).not.toContain('<form')
  })

  it('labels missing photography and profiles and presents the learning rhythm once', () => {
    expect(text).toContain('Photo placeholder')
    expect(text).toContain('Facilitator profile placeholder')
    for (const stage of ['Learn', 'Practise', 'Reflect', 'Connect'])
      expect(text.match(new RegExp(`<h3>${stage}</h3>`, 'g'))).toHaveLength(1)
    expect(markup).not.toContain('data-reveal')
    expect(markup).not.toContain('ht-sculpture')
  })
})
