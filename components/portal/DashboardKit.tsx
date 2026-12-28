'use client'

import { useId, type ReactNode } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import NumberFlow from '@number-flow/react'
import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { PersonalGreeting } from './PersonalGreeting'
import { cn } from '@/lib/utils/cn'

export function DashboardReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0.12 : 0.32,
        delay: reduced ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export function DashboardIntro({
  name,
  eyebrow,
  title,
  description,
  action,
}: {
  name?: string
  eyebrow: string
  title?: ReactNode
  description: string
  action?: ReactNode
}) {
  return (
    <div className="dashboard-intro">
      <div>
        <p className="portal-eyebrow">{eyebrow}</p>
        <h1 data-page-title="">
          {title ?? (name ? <PersonalGreeting name={name} /> : 'A little progress, every day.')}
        </h1>
        <p className="dashboard-intro-copy">{description}</p>
      </div>
      {action}
    </div>
  )
}

export function DashboardPanel({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
}) {
  return (
    <section
      className={cn(
        'dashboard-panel',
        interactive && 'dashboard-panel-interactive',
        className
      )}
      onPointerMove={
        interactive
          ? (event) => {
              if (event.pointerType !== 'mouse') return
              const rect = event.currentTarget.getBoundingClientRect()
              event.currentTarget.style.setProperty(
                '--spot-x',
                `${event.clientX - rect.left}px`
              )
              event.currentTarget.style.setProperty(
                '--spot-y',
                `${event.clientY - rect.top}px`
              )
            }
          : undefined
      }
    >
      {children}
    </section>
  )
}

export function DashboardHeading({
  title,
  caption,
  href,
  linkLabel = 'View all',
}: {
  title: string
  caption?: string
  href?: string
  linkLabel?: string
}) {
  return (
    <div className="dashboard-panel-heading">
      <div>
        <h2>{title}</h2>
        {caption && <p>{caption}</p>}
      </div>
      {href && (
        <Link href={href} className="portal-text-link">
          {linkLabel}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export function DashboardAction({
  href,
  children,
  secondary = false,
  className,
}: {
  href: string
  children: ReactNode
  secondary?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'portal-action',
        secondary && 'portal-action-secondary',
        className
      )}
    >
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function DashboardNumber({
  value,
  suffix = '',
  loading = false,
}: {
  value: number
  suffix?: string
  loading?: boolean
}) {
  const reduced = useReducedMotion()
  return loading ? (
    <span className="dashboard-number-loading">
      <span aria-hidden="true">—</span>
      <span className="sr-only">Data not yet available</span>
    </span>
  ) : (
    <NumberFlow
      value={value}
      suffix={suffix}
      animated={!reduced}
      format={{ maximumFractionDigits: 1 }}
    />
  )
}

export function DashboardMetric({
  label,
  value,
  suffix,
  detail,
  icon: Icon,
  tone,
  loading,
}: {
  label: string
  value: number
  suffix?: string
  detail: string
  icon: LucideIcon
  tone?: 'plum' | 'sage'
  loading?: boolean
}) {
  return (
    <DashboardPanel
      className={cn('dashboard-metric', tone && `dashboard-metric-${tone}`)}
    >
      <div className="dashboard-metric-top">
        <span>{label}</span>
        <Icon size={18} aria-hidden="true" />
      </div>
      <div className="dashboard-metric-value">
        <DashboardNumber value={value} suffix={suffix} loading={loading} />
      </div>
      <p>{detail}</p>
    </DashboardPanel>
  )
}

export function DashboardProgressRing({
  value,
  label,
  unavailable = false,
}: {
  value: number
  label: string
  unavailable?: boolean
}) {
  const reduced = useReducedMotion()
  const safe = unavailable ? 0 : Math.max(0, Math.min(100, value))
  return (
    <div
      className="dashboard-progress-ring"
      role="img"
      aria-label={
        unavailable ? `${label}: data not yet available` : `${label}: ${safe}%`
      }
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="dashboard-ring-track" cx="60" cy="60" r="49" />
        <motion.circle
          className="dashboard-ring-value"
          cx="60"
          cy="60"
          r="49"
          pathLength="100"
          strokeDasharray="100"
          initial={{ strokeDashoffset: reduced ? 100 - safe : 100 }}
          animate={{ strokeDashoffset: 100 - safe }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <span>
        <strong>
          <DashboardNumber value={safe} suffix="%" loading={unavailable} />
        </strong>
        <small>{label}</small>
      </span>
    </div>
  )
}

/** Original paper-leaf illustration of reflection, practice, knowledge and connection. */
export function GrowthBloom({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={cn('growth-bloom', className)} aria-hidden="true">
      <svg viewBox="0 0 300 300" fill="none">
        <defs>
          <linearGradient
            id={`${id}-leaf`}
            x1="80"
            y1="60"
            x2="206"
            y2="160"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f4f8d9" />
            <stop offset=".48" stopColor="#c8e0a5" />
            <stop offset="1" stopColor="#6d9c73" />
          </linearGradient>
          <linearGradient
            id={`${id}-edge`}
            x1="102"
            y1="64"
            x2="178"
            y2="185"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f5f9e2" />
            <stop offset="1" stopColor="#315b43" />
          </linearGradient>
          <filter
            id={`${id}-shadow`}
            x="0"
            y="0"
            width="300"
            height="300"
            filterUnits="userSpaceOnUse"
          >
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="9"
              floodColor="#0d3021"
              floodOpacity=".25"
            />
          </filter>
        </defs>
        <g filter={`url(#${id}-shadow)`}>
          {[0, 90, 180, 270].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 150 150)`}>
              <path
                d="M150 151C91 144 69 102 85 63C130 59 170 89 150 151Z"
                fill={`url(#${id}-leaf)`}
                stroke={`url(#${id}-edge)`}
                strokeWidth="1.5"
              />
              <path
                d="M150 151C131 123 110 95 85 63"
                stroke="#f4f8d9"
                strokeOpacity=".55"
                strokeWidth="1.5"
              />
              <path
                d="M144 141C134 107 118 83 98 72"
                stroke="#426c49"
                strokeOpacity=".27"
              />
            </g>
          ))}
          <circle cx="150" cy="150" r="16" fill="#ddecbd" />
          <circle cx="150" cy="150" r="9" fill="#b3cf91" />
        </g>
      </svg>
      <span className="growth-bloom-orbit" />
    </div>
  )
}

export function DashboardNotice({
  children,
  retry,
}: {
  children: ReactNode
  retry?: () => void
}) {
  return (
    <div className="dashboard-notice" role="status">
      <span>{children}</span>
      {retry && (
        <button type="button" onClick={retry}>
          Try again
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
