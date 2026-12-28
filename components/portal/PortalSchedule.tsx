'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { PortalRole } from './portal-config'

export type PortalEvent = {
  id: string
  title: string
  event_type: string
  scheduled_date: string | null
}

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

export function PortalSchedule({ role }: { role: PortalRole }) {
  const [events, setEvents] = useState<PortalEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    let active = true
    async function load() {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('weekly_events')
          .select('id, title, event_type, scheduled_date')
          .gte('scheduled_date', new Date().toISOString())
          .order('scheduled_date', { ascending: true })
          .limit(20)
        if (error) throw error
        if (active) setEvents(data ?? [])
      } catch {
        if (active) setUnavailable(true)
      } finally {
        if (active) setLoading(false)
      }
    }
    void load()
    return () => {
      active = false
    }
  }, [])
  return (
    <SchedulePanel
      role={role}
      events={events}
      loading={loading}
      unavailable={unavailable}
    />
  )
}

export function SchedulePanel({
  role,
  events,
  loading = false,
  unavailable = false,
}: {
  role: PortalRole
  events: PortalEvent[]
  loading?: boolean
  unavailable?: boolean
}) {
  const [month, setMonth] = useState(() => new Date())
  const [selected, setSelected] = useState<string | null>(null)
  const today = new Date()
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1)
  const offset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0
  ).getDate()
  const visibleEvents = selected
    ? events.filter(
        (event) =>
          event.scheduled_date &&
          dayKey(new Date(event.scheduled_date)) === selected
      )
    : events
  const calendarHref = `/${role}/calendar`
  function moveMonth(direction: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + direction, 1))
    setSelected(null)
  }

  return (
    <section className="portal-schedule" aria-label="Your schedule">
      <div className="portal-schedule-title">
        <div className="portal-schedule-icon">
          <CalendarDays size={19} aria-hidden="true" />
        </div>
        <h2>Your schedule</h2>
        <Link href={calendarHref} aria-label="Open full calendar">
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="portal-month-heading">
        <span aria-live="polite">
          {month.toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric',
          })}
        </span>
        <div>
          <button
            type="button"
            onClick={() => moveMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => moveMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className="portal-month"
        aria-label={month.toLocaleDateString('en-GB', {
          month: 'long',
          year: 'numeric',
        })}
      >
        <div className="portal-weekdays" aria-hidden="true">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <span key={index}>{day}</span>
          ))}
        </div>
        <div className="portal-month-days">
          {Array.from({ length: offset }, (_, index) => (
            <span key={`empty-${index}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, index) => {
            const date = new Date(
              month.getFullYear(),
              month.getMonth(),
              index + 1
            )
            const key = dayKey(date)
            const hasEvent = events.some(
              (event) =>
                event.scheduled_date &&
                dayKey(new Date(event.scheduled_date)) === key
            )
            return (
              <button
                key={key}
                type="button"
                className={`${dayKey(today) === key ? 'is-today' : ''} ${selected === key ? 'is-selected' : ''}`}
                aria-label={`${date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${hasEvent ? ', has scheduled events' : ''}`}
                aria-pressed={selected === key}
                aria-current={dayKey(today) === key ? 'date' : undefined}
                onClick={() => setSelected(selected === key ? null : key)}
              >
                {index + 1}
                {hasEvent && <i aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>
      <div className="portal-agenda">
        <div className="portal-agenda-label">
          <span>{selected ? 'On this day' : 'Coming up'}</span>
          {selected && (
            <button type="button" onClick={() => setSelected(null)}>
              Show all
            </button>
          )}
        </div>
        {loading ? (
          <p role="status">Loading your sessions…</p>
        ) : unavailable ? (
          <div className="portal-agenda-empty">
            <Clock3 size={23} aria-hidden="true" />
            <h3>We couldn’t load your schedule.</h3>
            <p>Open the calendar to check your sessions.</p>
          </div>
        ) : visibleEvents.length ? (
          <ul>
            {visibleEvents.slice(0, 2).map((event) => (
              <li key={event.id}>
                <span className="portal-event-mark" aria-hidden="true" />
                <div>
                  <small>
                    {event.scheduled_date &&
                      new Date(event.scheduled_date).toLocaleDateString(
                        'en-GB',
                        {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        }
                      )}
                  </small>
                  <Link href={calendarHref}>{event.title}</Link>
                  <p>{event.event_type.replaceAll('_', ' ')}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="portal-agenda-empty">
            <CalendarDays size={25} aria-hidden="true" />
            <h3>A little space in your day.</h3>
            <p>
              {selected
                ? 'Nothing is scheduled for this date.'
                : 'Your upcoming sessions will appear here.'}
            </p>
          </div>
        )}
      </div>
      <Link href={calendarHref} className="portal-schedule-action">
        View calendar
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p className="portal-schedule-footnote">Make time for your growth.</p>
    </section>
  )
}
