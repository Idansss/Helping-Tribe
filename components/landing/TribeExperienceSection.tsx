'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Ear, NotebookPen, Users } from 'lucide-react'
import { LearningJourneyIllustration } from './LearningSculpture'

const experiences = [
  {
    icon: BookOpen,
    title: 'Learn',
    subtitle: 'Make space for new understanding.',
    text: 'Follow structured weekly modules, explore the foundations of helping, and build your knowledge one idea at a time.',
  },
  {
    icon: Ear,
    title: 'Practise',
    subtitle: 'Turn an idea into a useful skill.',
    text: 'Explore case studies and practice activities that help you think through real helping conversations with care and clear boundaries.',
  },
  {
    icon: NotebookPen,
    title: 'Reflect',
    subtitle: 'Notice what is changing in you.',
    text: 'Use your private learning journal to connect new ideas with your experience, questions and developing approach to helping.',
  },
  {
    icon: Users,
    title: 'Connect',
    subtitle: 'Grow with a community beside you.',
    text: 'Share questions and reflections in peer circles and facilitated discussions. Learn from different perspectives and keep the conversation going.',
  },
]
export function TribeExperienceSection() {
  const [active, setActive] = useState(0)
  const current = experiences[active]
  return (
    <section id="experience" className="ht-experience">
      <div className="ht-section ht-experience-inner">
        <div className="ht-experience-heading" data-reveal="heading">
          <div>
            <p className="ht-kicker">MORE THAN A COURSE</p>
            <h2>
              A rhythm for learning.
              <br />
              <em>A space for growth.</em>
            </h2>
          </div>
          <p>
            Knowledge becomes more meaningful when you can practise it, reflect
            on it and share the journey.
          </p>
        </div>
        <div className="ht-journey-art" data-reveal>
          <LearningJourneyIllustration active={active} />
        </div>
        <div
          className="ht-experience-controls"
          role="group"
          aria-label="Explore the learning experience"
        >
          {experiences.map(({ icon: Icon, title, subtitle }, index) => (
            <button
              key={title}
              type="button"
              aria-pressed={active === index}
              aria-controls="experience-detail"
              onClick={() => setActive(index)}
            >
              <span className="ht-experience-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{subtitle}</small>
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div
          className="ht-experience-detail"
          id="experience-detail"
          aria-live="polite"
        >
          <p key={active}>{current.text}</p>
          <Link href="/apply">
            Find your place in the tribe
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
