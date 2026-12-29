import React, { type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { CURRICULUM_MODULES, SITE_CONFIG } from '@/lib/brand/site-config'
import { FAQS } from '@/lib/brand/faq'
import { COHORT, formatCohortDate, formatCohortPrice } from '@/lib/cohort'
import { FACULTY } from '@/lib/faculty'
import { JsonLd } from '@/components/json-ld'
import { faqJsonLd } from '@/lib/brand/structured-data'
import { LearningRoomNav, ReflectionNote } from './LearningRoomControls'

function PhotoPlaceholder({
  title,
  children,
  hero = false,
}: {
  title: string
  children: ReactNode
  hero?: boolean
}) {
  return (
    <figure className={`lr-photo${hero ? ' lr-hero-photo' : ''}`}>
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
      <figcaption>
        Photo placeholder: consented school photograph required
      </figcaption>
    </figure>
  )
}

function Disclosure({
  title,
  children,
  week,
}: {
  title: string
  children: ReactNode
  week?: number
}) {
  return (
    <details className="lr-disclosure">
      <summary>
        {week !== undefined && (
          <span className="lr-week">{String(week).padStart(2, '0')}</span>
        )}
        <span>{title}</span>
        <Plus className="lr-plus" size={20} aria-hidden="true" />
      </summary>
      <div className="lr-disclosure-body">{children}</div>
    </details>
  )
}

const experiences = [
  [
    'Learn',
    'Follow structured weekly modules and explore the foundations of helping.',
  ],
  [
    'Practise',
    'Think through helping conversations with care and clear boundaries.',
  ],
  [
    'Reflect',
    'Connect new ideas with your experience in your private learning journal.',
  ],
  [
    'Connect',
    'Share questions and reflections in peer circles and facilitated discussions.',
  ],
] as const

const steps = [
  [
    'Apply securely',
    'Complete the application online and save your progress if you need to return.',
  ],
  [
    'Receive a decision',
    'The admissions team reviews your submission and contacts you through the verified process.',
  ],
  [
    'Pay and onboard',
    'Approved applicants complete payment before receiving secure learner access.',
  ],
] as const

function CohortFacts() {
  if (!COHORT.startDate && !COHORT.applicationDeadline && !COHORT.price)
    return null
  return (
    <dl className="lr-cohort-facts">
      {COHORT.startDate && (
        <div>
          <dt>Next start date</dt>
          <dd>{formatCohortDate(COHORT.startDate)}</dd>
        </div>
      )}
      {COHORT.applicationDeadline && (
        <div>
          <dt>Applications close</dt>
          <dd>{formatCohortDate(COHORT.applicationDeadline)}</dd>
        </div>
      )}
      {COHORT.price && (
        <div>
          <dt>Programme fee</dt>
          <dd>{formatCohortPrice(COHORT.price)}</dd>
        </div>
      )}
    </dl>
  )
}

export function LearningRoomLanding() {
  return (
    <div className="lr-landing">
      <LearningRoomNav />
      <main id="main-content">
        <section className="lr-hero lr-wrap" aria-labelledby="hero-heading">
          <div className="lr-hero-copy">
            <h1 id="hero-heading">
              Learn to help.
              <br />
              <em>With care.</em>
            </h1>
            <p>
              A{' '}
              {SITE_CONFIG.programme.durationWeeks.value === 9
                ? 'nine'
                : SITE_CONFIG.programme.durationWeeks.value}
              -week journey in counselling and positive psychology. For people
              who want to listen well and support others with care.
            </p>
            <div className="lr-actions">
              <Link className="lr-button" href="/apply">
                Start your journey
              </Link>
              <Link className="lr-text-link" href="#curriculum">
                Explore the programme
              </Link>
            </div>
            <ul className="lr-facts" aria-label="Programme at a glance">
              <li>
                {SITE_CONFIG.programme.durationWeeks.value === 9
                  ? 'Nine'
                  : SITE_CONFIG.programme.durationWeeks.value}{' '}
                weeks
              </li>
              <li>Online learning</li>
              <li>Guided practice</li>
            </ul>
          </div>
          <PhotoPlaceholder title="A conversation worth making space for" hero>
            Replace this space with a real photograph of learners and a
            facilitator practising together.
          </PhotoPlaceholder>
        </section>
        <section className="lr-wrap lr-section lr-about" id="about">
          <div>
            <h2>
              A school for the people
              <br />
              who care for people
            </h2>
            <p className="lr-large-copy">
              You already know what it means to care. This is a place to turn
              that intention into a more thoughtful, grounded helping practice.
            </p>
          </div>
          <div>
            <p>
              The Helping Tribe brings counselling and positive psychology into
              a guided learning experience, with Nigerian and African community
              contexts.
            </p>
            <p>
              For community workers, educators, caregivers, health workers,
              ministry leaders and aspiring counsellors.
            </p>
            <Link className="lr-text-link" href="#curriculum">
              See what you’ll learn
            </Link>
          </div>
        </section>
        <section className="lr-people lr-section" id="faculty">
          <div className="lr-wrap">
            <div className="lr-section-head">
              <h2>
                People to learn with.
                <br />
                Space to ask.
              </h2>
              <p>
                Guided practice, useful feedback and different perspectives are
                part of the learning experience.
              </p>
            </div>
            <div className="lr-people-grid">
              <PhotoPlaceholder title="A real learning moment">
                A facilitator and learners in a school-approved practice
                session.
              </PhotoPlaceholder>
              <div className="lr-people-copy">
                <h3>Meet your facilitators</h3>
                {FACULTY.length ? (
                  <ul className="lr-faculty-list">
                    {FACULTY.map((person) => (
                      <li key={person.name}>
                        <Image
                          src={person.photo}
                          alt={person.name}
                          width={160}
                          height={160}
                        />
                        <h4>{person.name}</h4>
                        <p>
                          {person.credentials} — {person.role}
                        </p>
                        <p>{person.bio}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="lr-profile-placeholder">
                    <strong>Facilitator profile placeholder</strong>
                    <p>
                      Approved name, role, qualifications and biography needed
                      from the school.
                    </p>
                  </div>
                )}
                <h3>Learn alongside your peers</h3>
                <p>
                  Share questions and reflections in peer circles and
                  facilitated discussions. Learn from different perspectives and
                  keep the conversation going.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="lr-section lr-wrap lr-curriculum" id="curriculum">
          <div>
            <h2>
              Nine weeks.
              <br />A connected path.
            </h2>
            <p>
              From the foundations of helping to reflection, practice and
              integration.
            </p>
            <p className="lr-meta">The HELP Foundations programme</p>
          </div>
          <div className="lr-modules">
            {CURRICULUM_MODULES.map((module) => (
              <Disclosure
                key={module.week}
                week={module.week}
                title={module.title}
              >
                <p>{module.description}</p>
              </Disclosure>
            ))}
          </div>
        </section>
        <section className="lr-experience lr-section" id="experience">
          <div className="lr-wrap">
            <div className="lr-section-head">
              <h2>
                Learning that makes
                <br />
                room for practice
              </h2>
              <p>
                Knowledge becomes more meaningful when you can practise it,
                reflect on it and share the journey.
              </p>
            </div>
            <div className="lr-rhythm" id="experience-detail">
              {experiences.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <ReflectionNote />
          </div>
        </section>
        <section className="lr-admission lr-section" id="enrollment">
          <div className="lr-wrap">
            <div className="lr-section-head">
              <h2>Your next step</h2>
              <div>
                <p>
                  Bring your curiosity, your care and your willingness to learn.
                </p>
                <Link className="lr-button" href="/apply">
                  Start your application
                </Link>
                <Link className="lr-resume" href="/apply/resume">
                  Resume an application
                </Link>
              </div>
            </div>
            <CohortFacts />
            <ol>
              {steps.map(([title, text], index) => (
                <li key={title}>
                  <span className="lr-step" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="lr-admission-note">
              Cohort dates, availability and payment information are shown in
              the application process.
            </p>
          </div>
        </section>
        <section className="lr-section lr-wrap lr-faq" id="faq">
          <JsonLd data={faqJsonLd()} />
          <div>
            <h2>
              Questions before
              <br />
              you begin?
            </h2>
            <Link className="lr-text-link" href="/contact">
              Contact the school
            </Link>
          </div>
          <div>
            {FAQS.map((faq) => (
              <Disclosure title={faq.question} key={faq.question}>
                <p>{faq.answer}</p>
              </Disclosure>
            ))}
          </div>
        </section>
      </main>
      <footer className="lr-footer">
        <div className="lr-wrap lr-footer-main">
          <div className="lr-footer-brand">
            <Link href="/" aria-label="Helping Tribe home">
              <Image src="/logo.png" width={52} height={52} alt="" />
            </Link>
            <h2>
              Helping begins
              <br />
              with people.
            </h2>
          </div>
          <nav aria-label="Explore the school">
            <h3>The school</h3>
            {SITE_CONFIG.publicNavigation.map((item) => (
              <Link key={item.href} href={`/${item.href}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Portal access">
            <h3>Your portal</h3>
            <Link href="/apply">Start an application</Link>
            <Link href="/apply/resume">Resume an application</Link>
            <Link href="/student/login">Learner login</Link>
            <Link href="/mentor-login">Facilitator login</Link>
            <Link href="/staff/login">Administrator login</Link>
          </nav>
          <div>
            <h3>Contact</h3>
            <a href={`mailto:${SITE_CONFIG.contact.email.value}`}>
              {SITE_CONFIG.contact.email.value}
            </a>
            <a href="tel:+2347030052021">{SITE_CONFIG.contact.phone.value}</a>
            <Link href="/contact">Contact support</Link>
          </div>
        </div>
        <div className="lr-wrap lr-footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.organisation.name}. All
            rights reserved.
          </p>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
