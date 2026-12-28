'use client'

import { useEffect, useRef, useState, type ComponentProps } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'

/** Keeps navigation close at hand without covering content while reading down. */
export function ScrollHeader({ className, children, ...props }: ComponentProps<'header'>) {
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    let previous = window.scrollY
    let travel = 0
    setHidden(false)
    const onScroll = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const next = Math.max(0, Math.min(max, window.scrollY))
      const delta = next - previous
      previous = next
      if (next < 96) {
        travel = 0
        setHidden(false)
        return
      }
      if (!delta) return
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta
      if (travel > 16 && !ref.current?.querySelector(':focus-visible')) setHidden(true)
      if (travel < -8) setHidden(false)
    }
    const onFocus = (event: FocusEvent) => {
      if ((event.target as HTMLElement).matches(':focus-visible')) setHidden(false)
    }
    const header = ref.current
    window.addEventListener('scroll', onScroll, { passive: true })
    header?.addEventListener('focusin', onFocus)
    return () => {
      window.removeEventListener('scroll', onScroll)
      header?.removeEventListener('focusin', onFocus)
    }
  }, [pathname])

  return (
    <header
      ref={ref}
      data-scroll-hidden={hidden}
      className={cn('site-scroll-header', className)}
      {...props}
    >
      {children}
    </header>
  )
}
