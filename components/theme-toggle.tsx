'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { useReducedMotion } from 'framer-motion'
import { flushSync } from 'react-dom'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [changing, setChanging] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    setMounted(true)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])
  const dark = mounted && resolvedTheme === 'dark'
  function toggle() {
    if (changing) return
    const apply = () => flushSync(() => setTheme(dark ? 'light' : 'dark'))
    setChanging(true)
    if (!reduced && typeof document.startViewTransition === 'function') {
      document.documentElement.dataset.themeSwitching = 'true'
      const transition = document.startViewTransition(apply)
      void transition.finished
        .catch(() => {})
        .finally(() => {
          delete document.documentElement.dataset.themeSwitching
        })
    } else {
      apply()
    }
    timer.current = setTimeout(() => setChanging(false), reduced ? 0 : 650)
  }
  return (
    <button
      type="button"
      className="theme-switch"
      data-dark={dark}
      data-changing={changing}
      aria-label={dark ? 'Use light appearance' : 'Use dark appearance'}
      aria-pressed={dark}
      title={dark ? 'Use light appearance' : 'Use dark appearance'}
      onClick={toggle}
    >
      <span className="theme-switch-track" aria-hidden="true">
        <span className="theme-switch-moon">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="theme-switch-sun" />
        <span className="theme-switch-stars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="theme-switch-halo" />
      </span>
    </button>
  )
}
