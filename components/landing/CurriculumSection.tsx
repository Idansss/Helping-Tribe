import Link from 'next/link'
import { ArrowUpRight, BookOpen, Check, Sprout } from 'lucide-react'
import { CURRICULUM_MODULES } from '@/lib/brand/site-config'
import { Disclosure } from './Disclosure'

export function CurriculumSection() {
  return (
    <section id="curriculum" className="ht-curriculum ht-section">
      <div className="ht-curriculum-overview" data-reveal="heading">
        <p className="ht-kicker">THE HELP FOUNDATIONS PROGRAMME</p>
        <h2>
          A little further.
          <br />
          <em>Every week.</em>
        </h2>
        <p>
          Nine connected modules. A guided pathway from the foundations of
          helping to reflection, practice and integration.
        </p>
        <div className="ht-curriculum-emblem" aria-hidden="true">
          <div className="ht-contour ht-contour-one" />
          <div className="ht-contour ht-contour-two" />
          <div className="ht-contour ht-contour-three" />
          <span>
            <Sprout size={36} />
          </span>
          <small>ROOM TO LEARN. ROOM TO GROW.</small>
        </div>
        <ul>
          <li>
            <Check size={15} aria-hidden="true" />
            Nine guided weeks
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            Foundational helping skills
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            Reflection and supported practice
          </li>
        </ul>
        <Link href="/apply" className="ht-text-link">
          Explore your next step
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="ht-module-list" data-reveal>
        {CURRICULUM_MODULES.map((module) => (
          <Disclosure
            key={module.week}
            className="ht-module"
            summaryClassName="ht-module-summary"
            contentClassName="ht-module-body"
            summary={
              <>
                <span className="ht-module-number">
                  {String(module.week).padStart(2, '0')}
                </span>
                <h3>{module.title}</h3>
              </>
            }
          >
            <div>
              <span className="ht-module-caption">
                <BookOpen size={14} aria-hidden="true" />
                Week {module.week}
              </span>
              <p>{module.description}</p>
            </div>
          </Disclosure>
        ))}
      </div>
    </section>
  )
}
