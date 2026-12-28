'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  BookOpen,
  Ear,
  HeartHandshake,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { useLowData } from '@/lib/contexts/LowDataContext'

type PlatformProps = {
  x: number
  y: number
  active?: boolean
  icon?: typeof BookOpen
  brand?: boolean
  scale?: number
}

function Platform({
  x,
  y,
  active,
  icon: Icon,
  brand,
  scale = 1,
}: PlatformProps) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className={`ht-platform ${active ? 'is-active' : ''}`}
    >
      <ellipse
        className="ht-platform-shadow"
        cx="0"
        cy="102"
        rx="104"
        ry="25"
      />
      <g className="ht-platform-object">
        <path
          className="ht-platform-edge-left"
          d="M-113 10 0 73V101L-109 40Q-113 38-113 32Z"
        />
        <path
          className="ht-platform-edge-right"
          d="M0 73 113 10V32Q113 38 109 40L0 101Z"
        />
        <g className="ht-platform-ribs">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={`M${-104 + i * 7} ${26 + i * 3.9}v18 M${104 - i * 7} ${26 + i * 3.9}v18`}
            />
          ))}
        </g>
        <path
          className="ht-platform-top"
          d="M-8-50Q0-55 8-50L109 6Q117 10 109 14L8 69Q0 74-8 69L-109 14Q-117 10-109 6Z"
        />
        <path
          className="ht-platform-inset"
          d="M-7-40Q0-44 7-40L90 6Q97 10 90 14L7 59Q0 63-7 59L-90 14Q-97 10-90 6Z"
        />
        <g
          transform="matrix(.92 .51 -.92 .51 0 10)"
          className="ht-platform-icon"
        >
          {brand ? (
            <image href="/logo.png" x="-38" y="-38" width="76" height="76" />
          ) : Icon ? (
            <Icon x={-25} y={-25} width={50} height={50} strokeWidth={1.35} />
          ) : null}
        </g>
      </g>
    </g>
  )
}

export function LearningSculpture() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { isLowData } = useLowData()
  const [replay, setReplay] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    let inView = false
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  const allowMotion = !reduced && !isLowData
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (!allowMotion || paused || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty(
      '--sculpture-x',
      `${Math.max(-4, Math.min(4, ((event.clientY - rect.top - rect.height / 2) / rect.height) * -8))}deg`,
    )
    ref.current.style.setProperty(
      '--sculpture-y',
      `${Math.max(-7, Math.min(7, ((event.clientX - rect.left - rect.width / 2) / rect.width) * 14))}deg`,
    )
  }
  function reset() {
    ref.current?.style.setProperty('--sculpture-x', '0deg')
    ref.current?.style.setProperty('--sculpture-y', '0deg')
  }
  return (
    <div
      ref={ref}
      className="ht-sculpture"
      data-motion={allowMotion}
      data-floating={allowMotion && !paused && visible}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div className="ht-sculpture-perspective" key={replay}>
        <svg
          viewBox="0 0 800 305"
          aria-hidden="true"
          className="ht-sculpture-svg"
        >
          <ellipse
            className="ht-sculpture-ground"
            cx="400"
            cy="247"
            rx="180"
            ry="27"
          />
          <g
            className="ht-sculpture-foundation"
            transform="translate(400 155) scale(1.35)"
          >
            <path d="m-133 45 124-68q9-5 18 0l124 68q9 5 0 10L9 123q-9 5-18 0l-124-68q-9-5 0-10Z" />
            <path d="m-124 49 124 69 124-69" />
          </g>
          <g className="ht-sculpture-top">
            <g className="ht-sculpture-float">
            <Platform x={400} y={100} brand active scale={1.28} />
            </g>
          </g>
          <g className="ht-sculpture-orbits">
            <path d="M95 154H215l36-21M549 133l36 21h120" />
            <circle cx="94" cy="154" r="3" />
            <circle cx="706" cy="154" r="3" />
          </g>
        </svg>
        <span className="ht-topic ht-topic-one">
          <Ear size={14} aria-hidden="true" />
          Listen with care
        </span>
        <span className="ht-topic ht-topic-two">
          <BookOpen size={14} aria-hidden="true" />
          Learn with purpose
        </span>
        <span className="ht-topic ht-topic-three">
          <HeartHandshake size={14} aria-hidden="true" />
          Grow together
        </span>
      </div>
      {allowMotion && (
        <div className="ht-sculpture-controls">
        <button
          className="ht-motion-toggle"
          type="button"
          aria-label={paused ? 'Resume floating animation' : 'Pause floating animation'}
          aria-pressed={paused}
          onClick={() => { setPaused((value) => !value); reset() }}
        >
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
        </button>
        <button
          className="ht-replay"
          type="button"
          onClick={() => setReplay((value) => value + 1)}
          aria-label="Replay the learning illustration"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Replay</span>
        </button>
        </div>
      )}
    </div>
  )
}

const icons = [BookOpen, Ear, NotebookPen, Users]
export function LearningJourneyIllustration({ active }: { active: number }) {
  return (
    <svg className="ht-journey-svg" viewBox="0 0 930 380" aria-hidden="true">
      <path
        className="ht-journey-line-under"
        d="M135 222C235 222 250 120 355 120S470 222 575 222 680 120 785 120"
      />
      <path
        className="ht-journey-line"
        pathLength="1"
        d="M135 222C235 222 250 120 355 120S470 222 575 222 680 120 785 120"
      />
      {icons.map((Icon, index) => (
        <Platform
          key={index}
          x={[135, 355, 575, 785][index]}
          y={[160, 58, 160, 58][index]}
          active={active === index}
          icon={Icon}
          scale={0.86}
        />
      ))}
      {['Learn', 'Practise', 'Reflect', 'Connect'].map((label, i) => (
        <text
          key={label}
          x={[135, 355, 575, 785][i]}
          y={[316, 214, 316, 214][i]}
          className={active === i ? 'is-active' : ''}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </svg>
  )
}
