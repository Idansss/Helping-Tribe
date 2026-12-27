'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCheck,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Users,
} from 'lucide-react'
import {
  DashboardAction,
  DashboardHeading,
  DashboardIntro,
  DashboardMetric,
  DashboardNumber,
  DashboardNotice,
  DashboardPanel,
  DashboardProgressRing,
  DashboardReveal,
  GrowthBloom,
} from './DashboardKit'
import { PortalSchedule } from './PortalSchedule'

export type OperationsMetrics = {
  learners: number
  mentors?: number
  modules: number
  completion: number
  ethics: number
  circles?: number
  applicants?: number
  logins?: number
  recentCompletions?: number
  participation?: number
  supervisionSessions?: number
}

export function OperationsDashboard({
  role,
  name,
  metrics,
  courses = [],
  loading = false,
  unavailable = false,
  onRetry,
}: {
  role: 'admin' | 'mentor'
  name: string
  metrics: OperationsMetrics
  courses?: { id: string; title: string; completionRate: number }[]
  loading?: boolean
  unavailable?: boolean
  onRetry?: () => void
}) {
  const admin = role === 'admin'
  const base = `/${role}`
  const actions = admin
    ? [
        {
          title: 'Admissions',
          detail: 'Give the next cohort a great start.',
          href: '/admin/applicants',
          count: metrics.applicants ?? 0,
          label: 'awaiting review',
          icon: ClipboardCheck,
        },
        {
          title: 'People & access',
          detail: 'The right support for every learner.',
          href: '/admin/users',
          count: metrics.learners,
          label: 'learner accounts',
          icon: Users,
        },
        {
          title: 'Course workspace',
          detail: 'Keep your programme moving forward.',
          href: '/admin/courses',
          count: metrics.modules,
          label: 'programme modules',
          icon: BookOpen,
        },
      ]
    : [
        {
          title: 'Review & feedback',
          detail: 'Your insight makes the difference.',
          href: '/mentor/grading',
          count: undefined,
          label: 'Open review workspace',
          icon: ClipboardCheck,
        },
        {
          title: 'My learners',
          detail: 'Stay close to the people you guide.',
          href: '/mentor/students',
          count: metrics.learners,
          label: 'assigned learners',
          icon: Users,
        },
        {
          title: 'Peer circles',
          detail: 'Make space for shared reflection.',
          href: '/mentor/groups',
          count: metrics.supervisionSessions ?? 0,
          label: 'supervision sessions',
          icon: HeartHandshake,
        },
      ]

  return (
    <div className="tribe-dashboard" aria-busy={loading}>
      <DashboardReveal>
        <DashboardIntro
          eyebrow={admin ? 'THE TRIBE AT A GLANCE' : 'YOUR MENTOR SPACE'}
          title={`Welcome back, ${name.split(' ')[0]}.`}
          description={
            admin
              ? 'A clear view of your people, your programme, and what needs you next.'
              : 'A little guidance from you. A meaningful step forward for someone else.'
          }
          action={
            <DashboardAction href={`${base}/reports`} secondary>
              View reports
            </DashboardAction>
          }
        />
      </DashboardReveal>
      {unavailable && (
        <DashboardNotice retry={onRetry}>
          Some dashboard information couldn’t be loaded. Please try again.
        </DashboardNotice>
      )}
      <div className="dashboard-layout">
        <div className="dashboard-primary">
          <DashboardReveal delay={0.04}>
            <section className="dashboard-hero dashboard-hero-operations">
              <div className="dashboard-hero-copy">
                <span className="dashboard-hero-kicker">
                  <span />
                  {admin
                    ? 'GROWING A COMMUNITY OF HELPERS'
                    : 'SUPPORT THAT MAKES A DIFFERENCE'}
                </span>
                <h2>
                  {admin ? (
                    <>
                      Good people.
                      <br />
                      Meaningful progress.
                    </>
                  ) : (
                    <>
                      Help someone
                      <br />
                      find their next step.
                    </>
                  )}
                </h2>
                <p>
                  {admin
                    ? 'Bring the details together so your tribe can focus on what matters: learning to help.'
                    : 'See where your learners are, share thoughtful feedback, and keep the conversation going.'}
                </p>
                <DashboardAction
                  href={admin ? '/admin/applicants' : '/mentor/grading'}
                >
                  {admin ? 'Review admissions' : 'Open review workspace'}
                </DashboardAction>
              </div>
              <GrowthBloom />
              <span className="dashboard-hero-edition">
                THE HELPING TRIBE
                <br />
                {admin
                  ? 'GROWTH STARTS WITH CARE.'
                  : 'GUIDANCE. CONNECTION. GROWTH.'}
              </span>
            </section>
          </DashboardReveal>
          <DashboardReveal delay={0.08}>
            <div className="dashboard-metrics-grid">
              <DashboardMetric
                label={admin ? 'Learner accounts' : 'My learners'}
                value={metrics.learners}
                detail={
                  admin
                    ? 'Across the learning community'
                    : 'Assigned through your peer circles'
                }
                icon={Users}
                loading={loading || unavailable}
              />
              <DashboardMetric
                label={admin ? 'Mentors & faculty' : 'Circle participation'}
                value={
                  admin ? (metrics.mentors ?? 0) : (metrics.participation ?? 0)
                }
                suffix={admin ? '' : '%'}
                detail={
                  admin
                    ? 'People guiding the journey'
                    : 'Across the learning community'
                }
                icon={HeartHandshake}
                tone="plum"
                loading={loading || unavailable}
              />
              <DashboardMetric
                label="Programme modules"
                value={metrics.modules}
                detail="Knowledge that builds confidence"
                icon={BookOpen}
                tone="sage"
                loading={loading || unavailable}
              />
            </div>
          </DashboardReveal>
          <DashboardReveal delay={0.12}>
            <DashboardPanel className="dashboard-action-panel">
              <DashboardHeading
                title="Make an impact today"
                caption="The workspaces that keep your tribe moving."
              />
              <div className="dashboard-operation-list">
                {actions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="dashboard-operation"
                  >
                    <span className="dashboard-tool-icon">
                      <action.icon size={21} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{action.title}</h3>
                      <p>{action.detail}</p>
                    </div>
                    <span className="dashboard-operation-count">
                      {action.count !== undefined && (
                        <strong>
                          <DashboardNumber
                            value={action.count}
                            loading={loading || unavailable}
                          />
                        </strong>
                      )}
                      <small>{action.label}</small>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </DashboardPanel>
          </DashboardReveal>
          <div className="dashboard-tools-grid">
            <DashboardReveal delay={0.16}>
              <DashboardPanel className="dashboard-learning-health">
                <DashboardHeading
                  title="Learning health"
                  caption="Programme-wide module completion"
                  href={`${base}/reports`}
                  linkLabel="Details"
                />
                <div className="dashboard-health-body">
                  <DashboardProgressRing
                    value={metrics.completion}
                    unavailable={loading || unavailable}
                    label="completed"
                  />
                  <div>
                    <span className="dashboard-health-icon">
                      <GraduationCap size={26} aria-hidden="true" />
                    </span>
                    <h3>Every step counts.</h3>
                    <p>See the progress behind your programme.</p>
                  </div>
                </div>
                <div className="dashboard-health-footer">
                  <CheckCheck size={17} aria-hidden="true" />
                  <span>Ethics module completion</span>
                  <strong>
                    <DashboardNumber
                      value={metrics.ethics}
                      suffix="%"
                      loading={loading || unavailable}
                    />
                  </strong>
                </div>
              </DashboardPanel>
            </DashboardReveal>
            <DashboardReveal delay={0.2}>
              <DashboardPanel
                className="dashboard-practice dashboard-team-note"
                interactive
              >
                <span className="dashboard-tool-icon">
                  <MessageCircle size={22} aria-hidden="true" />
                </span>
                <h2>
                  Keep the
                  <br />
                  conversation going.
                </h2>
                <p>A timely check-in can make all the difference.</p>
                <DashboardAction href={`${base}/messages`} secondary>
                  Open messages
                </DashboardAction>
              </DashboardPanel>
            </DashboardReveal>
          </div>
          {!admin && (
            <DashboardReveal delay={0.22}>
              <DashboardPanel className="dashboard-course-overview">
                <DashboardHeading
                  title="Module engagement"
                  caption="Completion among recorded module participants"
                  href="/mentor/courses"
                  linkLabel="All modules"
                />
                {loading ? (
                  <p className="dashboard-empty" role="status">
                    Loading modules…
                  </p>
                ) : courses.length ? (
                  <ul>
                    {courses.slice(0, 4).map((course, index) => (
                      <li key={course.id}>
                        <span className="dashboard-course-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <Link href="/mentor/courses">{course.title}</Link>
                        <span
                          className="dashboard-mini-progress"
                          role="img"
                          aria-label={`${course.completionRate}% complete`}
                        >
                          <i
                            style={{
                              width: `${Math.min(100, Math.max(0, course.completionRate))}%`,
                            }}
                          />
                        </span>
                        <strong>{course.completionRate}%</strong>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="dashboard-empty">
                    Your programme modules will appear here.
                  </p>
                )}
              </DashboardPanel>
            </DashboardReveal>
          )}
        </div>
        <DashboardReveal delay={0.12} className="dashboard-secondary">
          <PortalSchedule role={role} />
          <DashboardPanel className="dashboard-support">
            <span className="portal-eyebrow">
              {admin
                ? 'THIS WEEK IN YOUR TRIBE'
                : 'A LITTLE SPACE FOR CONNECTION'}
            </span>
            <h2>{admin ? 'Learning in motion.' : 'Stronger, together.'}</h2>
            {admin ? (
              <div className="dashboard-weekly-stats">
                <div>
                  <strong>
                    <DashboardNumber
                      value={metrics.logins ?? 0}
                      loading={loading || unavailable}
                    />
                  </strong>
                  <span>logins in the last 7 days</span>
                </div>
                <div>
                  <strong>
                    <DashboardNumber
                      value={metrics.recentCompletions ?? 0}
                      loading={loading || unavailable}
                    />
                  </strong>
                  <span>quiz & assignment activities</span>
                </div>
              </div>
            ) : (
              <p>Build trust, exchange ideas, and support your peer circles.</p>
            )}
            <Link
              href={admin ? '/admin/reports' : '/mentor/groups'}
              className="portal-text-link"
            >
              {admin ? 'Explore reports' : 'Visit peer circles'}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </DashboardPanel>
        </DashboardReveal>
      </div>
    </div>
  )
}
