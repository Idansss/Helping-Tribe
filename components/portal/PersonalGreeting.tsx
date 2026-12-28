'use client'

import { useEffect, useState } from 'react'
import {
  chooseGreeting,
  formatGreeting,
  greetingPeriod,
  type GreetingPeriod,
} from '@/lib/portal/greetings'

const HISTORY_KEY = 'ht-greeting-history-v1'

export function PersonalGreeting({ name }: { name: string }) {
  const [template, setTemplate] = useState('Welcome back, {name}.')
  useEffect(() => {
    let current: GreetingPeriod | undefined
    function update() {
      const period = greetingPeriod(new Date().getHours())
      if (period === current) return
      current = period
      let recent: string[] = []
      try {
        const stored: unknown = JSON.parse(
          localStorage.getItem(HISTORY_KEY) || '[]',
        )
        if (Array.isArray(stored))
          recent = stored
            .filter((value): value is string => typeof value === 'string')
            .slice(-6)
      } catch {
        /* Greetings work without local storage. */
      }
      const next = chooseGreeting(period, recent)
      setTemplate(next)
      try {
        localStorage.setItem(
          HISTORY_KEY,
          JSON.stringify([...recent, next].slice(-6)),
        )
      } catch {
        /* Optional history. */
      }
    }
    update()
    const interval = window.setInterval(update, 60_000)
    window.addEventListener('focus', update)
    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', update)
    }
  }, [])
  return <>{formatGreeting(template, name)}</>
}
