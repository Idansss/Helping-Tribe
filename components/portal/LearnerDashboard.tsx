'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CircleHelp,
  FilePenLine,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  DashboardAction,
  DashboardHeading,
  DashboardIntro,
  DashboardNumber,
  DashboardPanel,
  DashboardProgressRing,
  DashboardReveal,
  GrowthBloom,
} from './DashboardKit'
import { PortalSchedule } from './PortalSchedule'

export type LearnerModule = {
  id: string
  title: string
  week_number: number
  completed: boolean
}
export type LearnerDashboardProps = {
  name: string
  currentWeek: number
  moduleProgress: number
  overallPercent: number
  journalCount: number
  isPeerCircleMember: boolean
  modules: LearnerModule[]
  currentModuleId?: string
  unavailable?: boolean
  onboarding?: ReactNode
}

export function LearnerDashboard({
  name,
  currentWeek,
  moduleProgress,
  overallPercent,
  journalCount,
  isPeerCircleMember,
  modules,
  currentModuleId,
  onboarding,
  unavailable = false,
}: LearnerDashboardProps) {
  const reduced = useReducedMotion()
  const completed = modules.filter((module) => module.completed).length
  const finished =
    !unavailable && modules.length > 0 && completed === modules.length
  const current = modules.find((module) => module.id === currentModuleId)
  const continueHref =
    !unavailable && currentModuleId
      ? `/learner/course/module/${currentModuleId}`
      : '/learner/course/modules'

  return (
    <div className="tribe-dashboard">
      <DashboardReveal>
        <DashboardIntro
          eyebrow="YOUR LEARNING SPACE"
          title={`Good to see you, ${name.split(' ')[0]}.`}
          description="Small steps. Meaningful growth. Your next chapter starts here."
          action={
            <Link href="/learner/resources" className="portal-intro-link">
              <BookOpen size={17} aria-hidden="true" />
              Explore resources
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          }
        />
      </DashboardReveal>
      <div className="dashboard-layout">
        <div className="dashboard-primary">
          <DashboardReveal delay={0.04}>
            <section className="dashboard-hero">
              <div className="dashboard-hero-copy">
                <span className="dashboard-hero-kicker">
                  <span />
                  {unavailable
                    ? 'YOUR LEARNING SPACE'
                    : finished
                      ? 'A MILESTONE WORTH CELEBRATING'
                      : modules.length
                        ? `YOUR JOURNEY · WEEK ${String(currentWeek).padStart(2, '0')}`
                        : 'YOUR JOURNEY STARTS HERE'}
                </span>
                <h2>
                  {finished ? (
                    <>
                      Look how far
                      <br />
                      you’ve grown.
                    </>
                  ) : (
                    <>
                      Become the helper
                      <br />
                      you want to be.
                    </>
                  )}
                </h2>
                <p>
                  {unavailable
                    ? 'Open your course to check your latest learning progress.'
                    : finished
                    ? 'You’ve completed every module. Revisit your learning or take the next step towards your certificate.'
                    : current?.title ||
                      'Build the knowledge, confidence and care to make a difference.'}
                </p>
                <DashboardAction
                  href={finished ? '/learner/certificate' : continueHref}
                >
                  {unavailable
                    ? 'View my course'
                    : finished
                      ? 'View certificate'
                      : moduleProgress > 0 || completed > 0
                        ? 'Continue learning'
                        : 'Explore my course'}
                </DashboardAction>
              </div>
              <GrowthBloom />
              <span className="dashboard-hero-edition">
                THE HELPING TRIBE
                <br />
                LEARN. CONNECT. GROW.
              </span>
            </section>
          </DashboardReveal>
          <DashboardReveal delay={0.08}>
            <DashboardPanel className="dashboard-journey">
              <DashboardHeading
                title="Your learning journey"
                caption={
                  unavailable
                    ? 'Your progress is temporarily unavailable.'
                    : modules.length
                      ? `${completed} of ${modules.length} modules complete. Keep growing at your pace.`
                      : 'Your programme modules will appear here.'
                }
                href="/learner/course/modules"
                linkLabel="My course"
              />
              <div className="dashboard-journey-body">
                <DashboardProgressRing
                  value={overallPercent}
                  label="completed"
                  unavailable={unavailable}
                />
                <div className="dashboard-journey-weeks">
                  <div
                    className="dashboard-week-rail"
                    aria-label="Programme modules"
                  >
                    {!unavailable &&
                      modules.map((module) => (
                        <Link
                          key={module.id}
                          href={`/learner/course/module/${module.id}`}
                          className={`dashboard-week ${module.completed ? 'is-complete' : module.id === currentModuleId ? 'is-current' : ''}`}
                          aria-label={`Week ${module.week_number}: ${module.title}${module.completed ? ', completed' : module.id === currentModuleId ? ', in progress' : ''}`}
                          aria-current={
                            module.id === currentModuleId ? 'step' : undefined
                          }
                        >
                          <span>
                            {module.completed ? (
                              <motion.span
                                initial={{ scale: reduced ? 1 : 0.7 }}
                                animate={{ scale: 1 }}
                              >
                                <Check size={17} aria-hidden="true" />
                              </motion.span>
                            ) : (
                              String(module.week_number).padStart(2, '0')
                            )}
                          </span>
                          <small>Week {module.week_number}</small>
                        </Link>
                      ))}
                  </div>
                  <div className="dashboard-journey-caption">
                    <span>
                      <i className="journey-key-complete" />
                      Complete
                    </span>
                    <span>
                      <i className="journey-key-current" />
                      Current
                    </span>
                    <span>
                      <i />
                      Ahead
                    </span>
                  </div>
                </div>
              </div>
            </DashboardPanel>
          </DashboardReveal>
          <div className="dashboard-tools-grid">
            <DashboardReveal delay={0.12}>
              <DashboardPanel className="dashboard-journal" interactive>
                <div className="dashboard-tool-heading">
                  <span className="dashboard-tool-icon">
                    <FilePenLine size={22} aria-hidden="true" />
                  </span>
                  <Link
                    href="/learner/journal/entries"
                    className="portal-icon-link"
                    aria-label="Open learning journal"
                  >
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </Link>
                </div>
                <h2>A moment to reflect.</h2>
                <p>Turn today’s learning into tomorrow’s insight.</p>
                <div className="dashboard-journal-bottom">
                  <span>
                    <strong>
                      <DashboardNumber
                        value={journalCount}
                        loading={unavailable}
                      />
                    </strong>{' '}
                    journal {journalCount === 1 ? 'entry' : 'entries'}
                  </span>
                  <Link href="/learner/journal/entries">
                    Open journal
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </DashboardPanel>
            </DashboardReveal>
            <DashboardReveal delay={0.16}>
              <DashboardPanel className="dashboard-practice" interactive>
                <div className="dashboard-tool-heading">
                  <span className="dashboard-tool-icon">
                    <Sparkles size={22} aria-hidden="true" />
                  </span>
                  <span className="portal-tag">Practice space</span>
                </div>
                <div className="dashboard-practice-lines" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <h2>
                  Confidence comes
                  <br />
                  with practice.
                </h2>
                <p>A safe space to put your counselling skills into action.</p>
                <DashboardAction href="/learner/practice/chat" secondary>
                  Meet your practice client
                </DashboardAction>
              </DashboardPanel>
            </DashboardReveal>
          </div>
          <DashboardReveal delay={0.2}>
            <DashboardPanel className="dashboard-community">
              <div className="dashboard-community-symbol" aria-hidden="true">
                <Users size={26} />
                <span />
                <span />
              </div>
              <div>
                <span className="portal-eyebrow">BETTER, TOGETHER</span>
                <h2>
                  {isPeerCircleMember
                    ? 'Your circle is here for you.'
                    : 'Find your people.'}
                </h2>
                <p>
                  {isPeerCircleMember
                    ? 'Share a reflection, ask a question, or reconnect with your peer circle.'
                    : 'Learning feels different when you have a community beside you.'}
                </p>
              </div>
              <DashboardAction href="/learner/circles" secondary>
                {isPeerCircleMember ? 'Open my circle' : 'Explore peer circles'}
              </DashboardAction>
            </DashboardPanel>
          </DashboardReveal>
          {onboarding && (
            <div className="dashboard-onboarding">{onboarding}</div>
          )}
        </div>
        <DashboardReveal delay={0.12} className="dashboard-secondary">
          <PortalSchedule role="learner" />
          <DashboardPanel className="dashboard-support">
            <span className="dashboard-tool-icon">
              <MessageCircle size={21} aria-hidden="true" />
            </span>
            <h2>
              A little guidance
              <br />
              goes a long way.
            </h2>
            <p>Connect with your mentor when you need a hand.</p>
            <Link href="/learner/messages" className="portal-text-link">
              Start a conversation
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </DashboardPanel>
          <Link className="portal-help-link" href="/learner/resources">
            <CircleHelp size={16} aria-hidden="true" />
            Looking for something? Visit resources.
          </Link>
        </DashboardReveal>
      </div>
    </div>
  )
}
