import Link from 'next/link'
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  LockKeyhole,
  Tag,
} from 'lucide-react'
import {
  COHORT,
  formatCohortDate,
  formatCohortPrice,
  hasCohortDetails,
} from '@/lib/cohort'

const steps = [
  {
    icon: FileCheck2,
    title: 'Apply securely',
    text: 'Complete the application online and save your progress if you need to return.',
  },
  {
    icon: CheckCircle2,
    title: 'Receive a decision',
    text: 'The admissions team reviews your submission and contacts you through the verified process.',
  },
  {
    icon: LockKeyhole,
    title: 'Pay and onboard',
    text: 'Approved applicants complete payment before receiving secure learner access.',
  },
] as const

/** Only the confirmed cohort fields become rows. */
function cohortFacts() {
  const facts: { icon: typeof CalendarClock; label: string; value: string }[] =
    []

  if (COHORT.startDate) {
    facts.push({
      icon: CalendarClock,
      label: 'Next start date',
      value: formatCohortDate(COHORT.startDate),
    })
  }
  if (COHORT.applicationDeadline) {
    facts.push({
      icon: CalendarClock,
      label: 'Applications close',
      value: formatCohortDate(COHORT.applicationDeadline),
    })
  }
  if (COHORT.price) {
    facts.push({
      icon: Tag,
      label: 'Programme fee',
      value: formatCohortPrice(COHORT.price),
    })
  }

  return facts
}

export function EnrollmentSection() {
  const facts = hasCohortDetails() ? cohortFacts() : []
  return (
    <section id="enrollment" className="ht-enrollment">
      <div className="ht-section">
        <div className="ht-enrollment-panel" data-reveal="scale">
          <div className="ht-enrollment-copy">
            <p className="ht-kicker">YOUR NEXT CHAPTER</p>
            <h2>
              It starts with
              <br />
              <em>a little courage.</em>
            </h2>
            <p>
              Bring your curiosity, your care and your willingness to learn.
              Take the first step towards a more grounded helping practice.
            </p>
            {facts.length > 0 && (
              <dl className="ht-cohort-facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>
                      <fact.icon size={15} aria-hidden="true" />
                      {fact.label}
                    </dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="ht-actions">
              <Link href="/apply" className="ht-button ht-button-lime">
                Start your application
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/apply/resume" className="ht-enrollment-resume">
                Resume an application
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <small>
              Cohort dates, availability and payment information are shown in
              the application process.
            </small>
          </div>
          <ol className="ht-admission-steps">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <span className="ht-admission-index">0{index + 1}</span>
                <div>
                  <Icon size={20} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
