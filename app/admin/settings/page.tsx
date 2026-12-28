'use client'

import { useEffect, useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Settings2, Calendar, BookOpen, LockOpen } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { COURSE_WEEKS, normalizeManualUnlockedWeeks } from '@/lib/settings/course-access'
import {
  createLearnerOnboardingDraft,
  type LearnerOnboardingSettings,
} from '@/lib/settings/learner-onboarding'
import { PageIntro } from '@/components/ui/page-intro'


const PORTAL_SETTINGS_STORAGE_KEY = 'ht-portal-settings'

const DEFAULT_PORTAL_SETTINGS = {
  portalName: 'Helping Tribe – Counseling LMS',
  portalDomain: 'helpingtribe.ng',
  aiFeatures: true,
  dashboardAnnouncements: true,
}

export default function AdminSettingsPage() {
  const [portalName, setPortalName] = useState(DEFAULT_PORTAL_SETTINGS.portalName)
  const [portalDomain, setPortalDomain] = useState(
    DEFAULT_PORTAL_SETTINGS.portalDomain,
  )
  const [aiFeatures, setAiFeatures] = useState(DEFAULT_PORTAL_SETTINGS.aiFeatures)
  const [dashboardAnnouncements, setDashboardAnnouncements] = useState(
    DEFAULT_PORTAL_SETTINGS.dashboardAnnouncements,
  )
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  // Registration window (from API)
  const [regOpensAt, setRegOpensAt] = useState<string>('')
  const [regClosesAt, setRegClosesAt] = useState<string>('')
  const [regLoading, setRegLoading] = useState(true)
  const [regSaving, setRegSaving] = useState(false)
  const [regMessage, setRegMessage] = useState<string | null>(null)

  // Course access overrides (from API)
  const [manualUnlockedWeeks, setManualUnlockedWeeks] = useState<number[]>([])
  const [courseAccessLoading, setCourseAccessLoading] = useState(true)
  const [courseAccessSaving, setCourseAccessSaving] = useState(false)
  const [courseAccessMessage, setCourseAccessMessage] = useState<string | null>(null)

  // Learner onboarding videos (from API)
  const [learnerOnboardingDraft, setLearnerOnboardingDraft] = useState(
    createLearnerOnboardingDraft()
  )
  const [learnerOnboardingLoading, setLearnerOnboardingLoading] = useState(true)
  const [learnerOnboardingSaving, setLearnerOnboardingSaving] = useState(false)
  const [learnerOnboardingMessage, setLearnerOnboardingMessage] = useState<string | null>(null)

  // Load saved settings on first mount
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = window.localStorage.getItem(PORTAL_SETTINGS_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<typeof DEFAULT_PORTAL_SETTINGS>
      if (!parsed) return
      if (parsed.portalName) setPortalName(parsed.portalName)
      if (parsed.portalDomain) setPortalDomain(parsed.portalDomain)
      if (typeof parsed.aiFeatures === 'boolean') setAiFeatures(parsed.aiFeatures)
      if (typeof parsed.dashboardAnnouncements === 'boolean') {
        setDashboardAnnouncements(parsed.dashboardAnnouncements)
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  // Persist settings whenever they change
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const payload = {
        portalName,
        portalDomain,
        aiFeatures,
        dashboardAnnouncements,
      }
      window.localStorage.setItem(
        PORTAL_SETTINGS_STORAGE_KEY,
        JSON.stringify(payload),
      )
    } catch {
      // ignore storage errors in demo
    }
  }, [portalName, portalDomain, aiFeatures, dashboardAnnouncements])

  // Load registration window from API
  useEffect(() => {
    let cancelled = false
    fetch('/api/settings/registration')
      .then((res) => res.json())
      .then((data: { opensAt?: string | null; closesAt?: string | null }) => {
        if (!cancelled) {
          setRegOpensAt(data.opensAt ?? '')
          setRegClosesAt(data.closesAt ?? '')
        }
      })
      .catch(() => { if (!cancelled) setRegMessage('Failed to load registration settings.') })
      .finally(() => { if (!cancelled) setRegLoading(false) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/settings/course-access')
      .then((res) => res.json())
      .then((data: { manualUnlockedWeeks?: number[] }) => {
        if (!cancelled) {
          setManualUnlockedWeeks(normalizeManualUnlockedWeeks(data.manualUnlockedWeeks ?? []))
        }
      })
      .catch(() => { if (!cancelled) setCourseAccessMessage('Failed to load course access settings.') })
      .finally(() => { if (!cancelled) setCourseAccessLoading(false) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/settings/learner-onboarding')
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Failed to load learner onboarding videos.')
        }
        return res.json()
      })
      .then((data: LearnerOnboardingSettings) => {
        if (!cancelled) {
          setLearnerOnboardingDraft(createLearnerOnboardingDraft(data))
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLearnerOnboardingMessage('Failed to load learner onboarding videos.')
        }
      })
      .finally(() => {
        if (!cancelled) setLearnerOnboardingLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  const handleSaveRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    setRegSaving(true)
    setRegMessage(null)
    try {
      const res = await fetch('/api/settings/registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opensAt: regOpensAt.trim() || null,
          closesAt: regClosesAt.trim() || null,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Failed to save')
      }
      setRegMessage('Registration window saved.')
      setTimeout(() => setRegMessage(null), 3000)
    } catch (err: unknown) {
      setRegMessage(err instanceof Error ? err.message : 'Failed to save.')
    } finally {
      setRegSaving(false)
    }
  }

  const handleSavePortal = (e: React.FormEvent) => {
    e.preventDefault()
    setSaveMessage('Portal settings saved.')
    setTimeout(() => setSaveMessage(null), 2500)
  }

  const handleResetDefaults = () => {
    setPortalName(DEFAULT_PORTAL_SETTINGS.portalName)
    setPortalDomain(DEFAULT_PORTAL_SETTINGS.portalDomain)
    setAiFeatures(DEFAULT_PORTAL_SETTINGS.aiFeatures)
    setDashboardAnnouncements(DEFAULT_PORTAL_SETTINGS.dashboardAnnouncements)
    setSaveMessage('Portal settings reset to defaults.')
    setTimeout(() => setSaveMessage(null), 2500)
  }

  const handleToggleManualUnlock = (weekNumber: number, enabled: boolean) => {
    if (weekNumber === 1) return
    setManualUnlockedWeeks((previous) => {
      const next = enabled
        ? [...previous, weekNumber]
        : previous.filter((week) => week !== weekNumber)
      return normalizeManualUnlockedWeeks(next)
    })
    setCourseAccessMessage(null)
  }

  const handleSaveCourseAccess = async (e: React.FormEvent) => {
    e.preventDefault()
    setCourseAccessSaving(true)
    setCourseAccessMessage(null)
    try {
      const res = await fetch('/api/settings/course-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          manualUnlockedWeeks,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Failed to save')
      }
      const data = await res.json().catch(() => ({ manualUnlockedWeeks }))
      setManualUnlockedWeeks(normalizeManualUnlockedWeeks(data.manualUnlockedWeeks ?? manualUnlockedWeeks))
      setCourseAccessMessage('Course access overrides saved.')
      setTimeout(() => setCourseAccessMessage(null), 3000)
    } catch (err: unknown) {
      setCourseAccessMessage(err instanceof Error ? err.message : 'Failed to save.')
    } finally {
      setCourseAccessSaving(false)
    }
  }

  const handleSaveLearnerOnboarding = async (e: React.FormEvent) => {
    e.preventDefault()
    setLearnerOnboardingSaving(true)
    setLearnerOnboardingMessage(null)
    try {
      const res = await fetch('/api/settings/learner-onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(learnerOnboardingDraft),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save')
      }
      setLearnerOnboardingDraft(createLearnerOnboardingDraft(data))
      setLearnerOnboardingMessage('Learner onboarding videos saved.')
      setTimeout(() => setLearnerOnboardingMessage(null), 3000)
    } catch (err: unknown) {
      setLearnerOnboardingMessage(err instanceof Error ? err.message : 'Failed to save.')
    } finally {
      setLearnerOnboardingSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <PageIntro  eyebrow="Programme operations" title={<>Account &amp; settings</>} description={<>Configure your HELPING TRIBE portal, user types, courses, skills,
            security and integrations.</>} />
      </div>

      <Card className="p-4">
        <Tabs defaultValue="portal" className="space-y-4">
          <TabsList className="flex flex-wrap justify-start gap-1 bg-slate-50 rounded-lg p-1">
            <TabsTrigger value="portal" className="text-xs px-3 py-1.5">
              Portal
            </TabsTrigger>
            <TabsTrigger value="registration" className="text-xs px-3 py-1.5">
              Registration
            </TabsTrigger>
            <TabsTrigger value="users" className="text-xs px-3 py-1.5">
              Users
            </TabsTrigger>
            <TabsTrigger value="user-types" className="text-xs px-3 py-1.5">
              User types
            </TabsTrigger>
            <TabsTrigger value="courses" className="text-xs px-3 py-1.5">
              Courses
            </TabsTrigger>
            <TabsTrigger value="categories" className="text-xs px-3 py-1.5">
              Categories
            </TabsTrigger>
            <TabsTrigger value="skills" className="text-xs px-3 py-1.5">
              Skills
            </TabsTrigger>
            <TabsTrigger value="integrations" className="text-xs px-3 py-1.5">
              Integrations
            </TabsTrigger>
            <TabsTrigger value="security" className="text-xs px-3 py-1.5">
              Security
            </TabsTrigger>
            <TabsTrigger value="import-export" className="text-xs px-3 py-1.5">
              Import‑Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portal" className="text-xs text-slate-600 space-y-3">
            <div className="flex items-center gap-2 text-slate-700">
              <Settings2 className="h-4 w-4 text-[var(--talent-primary)]" />
              <span className="font-medium text-sm">
                Portal identity &amp; branding
              </span>
            </div>

            <form onSubmit={handleSavePortal} className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="space-y-1">
                <label
                  htmlFor="portal-name"
                  className="text-[0.6875rem] font-medium text-slate-700"
                >
                  Portal name
                </label>
                <Input
                  id="portal-name"
                  value={portalName}
                  onChange={e => setPortalName(e.target.value)}
                  className="text-xs"
                />
                <p className="text-[0.625rem] text-slate-500">
                  Shown on the login page and browser tab title.
                </p>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="portal-domain"
                  className="text-[0.6875rem] font-medium text-slate-700"
                >
                  Base domain
                </label>
                <Input
                  id="portal-domain"
                  value={portalDomain}
                  onChange={e => setPortalDomain(e.target.value)}
                  className="text-xs"
                />
                <p className="text-[0.625rem] text-slate-500">
                  Used for links in emails and certificates.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
                  <div>
                    <p className="text-[0.6875rem] font-medium text-slate-800">
                      Dashboard announcements
                    </p>
                    <p className="text-[0.625rem] text-slate-500">
                      Show short messages on the admin and learner dashboards.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={dashboardAnnouncements}
                      onCheckedChange={setDashboardAnnouncements}
                      className="scale-125 data-[state=unchecked]:bg-slate-200 data-[state=checked]:bg-[var(--talent-primary)]"
                    />
                    <span className="text-[0.625rem] text-slate-600 min-w-[1.5rem] text-right">
                      {dashboardAnnouncements ? 'On' : 'Off'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
                  <div>
                    <p className="text-[0.6875rem] font-medium text-slate-800">
                      AI assistance
                    </p>
                    <p className="text-[0.625rem] text-slate-500">
                      Enable AI‑powered skill suggestions and copy helpers.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={aiFeatures}
                      onCheckedChange={setAiFeatures}
                      className="scale-125 data-[state=unchecked]:bg-slate-200 data-[state=checked]:bg-[var(--talent-primary)]"
                    />
                    <span className="text-[0.625rem] text-slate-600 min-w-[1.5rem] text-right">
                      {aiFeatures ? 'On' : 'Off'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 flex items-center justify-end gap-2 pt-1">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="text-[0.6875rem] text-slate-600"
                  onClick={handleResetDefaults}
                >
                  Reset to defaults
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="text-[0.6875rem] bg-[var(--talent-primary)] hover:bg-[var(--talent-primary-dark)] text-white"
                >
                  Save portal settings
                </Button>
                {saveMessage && (
                  <span className="text-[0.625rem] text-slate-500">{saveMessage}</span>
                )}
              </div>
            </form>
          </TabsContent>

          <TabsContent value="registration" className="text-xs text-slate-600 space-y-3">
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="h-4 w-4 text-[var(--talent-primary)]" />
              <span className="font-medium text-sm">
                Registration open / close
              </span>
            </div>
            <p className="text-[0.625rem] text-slate-500">
              Set when applicants can submit the application form. Leave a date empty for no limit on that side.
            </p>
            {regLoading ? (
              <p className="text-slate-500">Loading…</p>
            ) : (
              <form onSubmit={handleSaveRegistration} className="grid gap-3 md:grid-cols-2 max-w-md">
                <div className="space-y-1">
                  <Label htmlFor="reg-opens" className="text-[0.6875rem] font-medium text-slate-700">
                    Registration opens (date)
                  </Label>
                  <Input
                    id="reg-opens"
                    type="date"
                    value={regOpensAt}
                    onChange={(e) => setRegOpensAt(e.target.value)}
                    className="text-xs"
                  />
                  <p className="text-[0.625rem] text-slate-500">Optional. Before this date, the form is closed.</p>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="reg-closes" className="text-[0.6875rem] font-medium text-slate-700">
                    Registration closes (date)
                  </Label>
                  <Input
                    id="reg-closes"
                    type="date"
                    value={regClosesAt}
                    onChange={(e) => setRegClosesAt(e.target.value)}
                    className="text-xs"
                  />
                  <p className="text-[0.625rem] text-slate-500">Optional. After this date, the form is closed.</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-[0.625rem] text-slate-600">
                    Current status: {(() => {
                      const today = new Date().toISOString().slice(0, 10)
                      if (regOpensAt && today < regOpensAt) return <span className="text-amber-600">Opens on {regOpensAt}</span>
                      if (regClosesAt && today > regClosesAt) return <span className="text-red-600">Closed (since {regClosesAt})</span>
                      return <span className="text-emerald-600">Open</span>
                    })()}
                  </p>
                </div>
                <div className="md:col-span-2 flex items-center gap-2">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={regSaving}
                    className="text-[0.6875rem] bg-[var(--talent-primary)] hover:bg-[var(--talent-primary-dark)] text-white"
                  >
                    {regSaving ? 'Saving…' : 'Save registration window'}
                  </Button>
                  {regMessage && <span className="text-[0.625rem] text-slate-500">{regMessage}</span>}
                </div>
              </form>
            )}
          </TabsContent>

          <TabsContent value="users" className="text-xs text-slate-600 space-y-1">
            <p>Control user creation rules, defaults, login options and terms of service.</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Default user type for new registrations (e.g. Learner).</li>
              <li>Simple learner dashboard home (“My courses” vs full dashboard).</li>
              <li>Portal-wide default timezone with per-user overrides.</li>
              <li>SSO behaviour when using external identity providers.</li>
              <li>First-login Terms of Service acceptance and tracking.</li>
              <li>Custom user fields (department, employee ID, cohort, etc.).</li>
            </ul>
          </TabsContent>

          <TabsContent value="user-types" className="text-xs text-slate-600">
            Define permissions for SuperAdmin, Admin, Instructor and Learner roles.
          </TabsContent>

          <TabsContent value="courses" className="text-xs text-slate-600 space-y-3">
            <div className="flex items-center gap-2 text-slate-700">
              <BookOpen className="h-4 w-4 text-[var(--talent-primary)]" />
              <span className="font-medium text-sm">
                Manual learner access overrides
              </span>
            </div>
            <p className="text-[0.625rem] text-slate-500 max-w-2xl">
              Force-unlock specific weeks from the admin portal. When enabled, learners can open that week and its weekly course documents even if they have not completed the previous week yet.
            </p>
            {courseAccessLoading ? (
              <p className="text-slate-500">Loading…</p>
            ) : (
              <form onSubmit={handleSaveCourseAccess} className="space-y-4 max-w-3xl">
                <div className="grid gap-3 md:grid-cols-2">
                  {COURSE_WEEKS.map((weekNumber) => {
                    const alwaysOpen = weekNumber === 1
                    const enabled = alwaysOpen || manualUnlockedWeeks.includes(weekNumber)

                    return (
                      <div
                        key={weekNumber}
                        className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3"
                      >
                        <div>
                          <p className="text-[0.6875rem] font-medium text-slate-800">
                            Week {weekNumber}
                          </p>
                          <p className="text-[0.625rem] text-slate-500">
                            {alwaysOpen
                              ? 'Always available to learners.'
                              : enabled
                                ? 'Manually unlocked for all learners.'
                                : `Locked until Week ${weekNumber - 1} is complete.`}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {!alwaysOpen && enabled && (
                            <LockOpen className="h-4 w-4 text-emerald-600" />
                          )}
                          <Switch
                            checked={enabled}
                            disabled={alwaysOpen}
                            onCheckedChange={(checked) => handleToggleManualUnlock(weekNumber, checked)}
                            className="scale-125 data-[state=unchecked]:bg-slate-200 data-[state=checked]:bg-[var(--talent-primary)]"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={courseAccessSaving}
                    className="text-[0.6875rem] bg-[var(--talent-primary)] hover:bg-[var(--talent-primary-dark)] text-white"
                  >
                    {courseAccessSaving ? 'Saving…' : 'Save course access'}
                  </Button>
                  {courseAccessMessage && <span className="text-[0.625rem] text-slate-500">{courseAccessMessage}</span>}
                </div>
              </form>
            )}

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-slate-700">
                <BookOpen className="h-4 w-4 text-[var(--talent-primary)]" />
                <span className="font-medium text-sm">
                  Learner onboarding videos
                </span>
              </div>
              <p className="mt-1 max-w-2xl text-[0.625rem] text-slate-500">
                Configure the two non-teaching onboarding videos learners should see before diving into course work: one welcome/overview video and one portal-usage video. Use a direct MP4 URL or an embeddable YouTube/Vimeo link for in-portal playback.
              </p>
              {learnerOnboardingLoading ? (
                <p className="mt-3 text-slate-500">Loading...</p>
              ) : (
                <form
                  onSubmit={handleSaveLearnerOnboarding}
                  className="mt-3 space-y-4 max-w-3xl"
                >
                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <div>
                        <p className="text-[0.6875rem] font-medium text-slate-800">
                          Video 1: Welcome to the course
                        </p>
                        <p className="text-[0.625rem] text-slate-500">
                          Introduce learners to the program and explain what the course is about.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="welcome-video-title">Title</Label>
                        <Input
                          id="welcome-video-title"
                          value={learnerOnboardingDraft.welcomeVideo.title}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              welcomeVideo: {
                                ...previous.welcomeVideo,
                                title: e.target.value,
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="welcome-video-description">Short description</Label>
                        <Textarea
                          id="welcome-video-description"
                          value={learnerOnboardingDraft.welcomeVideo.description}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              welcomeVideo: {
                                ...previous.welcomeVideo,
                                description: e.target.value,
                              },
                            }))
                          }
                          className="min-h-[6rem]"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="welcome-video-url">Video URL</Label>
                        <Input
                          id="welcome-video-url"
                          type="url"
                          placeholder="https://..."
                          value={learnerOnboardingDraft.welcomeVideo.url}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              welcomeVideo: {
                                ...previous.welcomeVideo,
                                url: e.target.value,
                              },
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <div>
                        <p className="text-[0.6875rem] font-medium text-slate-800">
                          Video 2: How to use the portal
                        </p>
                        <p className="text-[0.625rem] text-slate-500">
                          Show learners how to navigate the portal and complete activities on the platform.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="portal-guide-video-title">Title</Label>
                        <Input
                          id="portal-guide-video-title"
                          value={learnerOnboardingDraft.portalGuideVideo.title}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              portalGuideVideo: {
                                ...previous.portalGuideVideo,
                                title: e.target.value,
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="portal-guide-video-description">Short description</Label>
                        <Textarea
                          id="portal-guide-video-description"
                          value={learnerOnboardingDraft.portalGuideVideo.description}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              portalGuideVideo: {
                                ...previous.portalGuideVideo,
                                description: e.target.value,
                              },
                            }))
                          }
                          className="min-h-[6rem]"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="portal-guide-video-url">Video URL</Label>
                        <Input
                          id="portal-guide-video-url"
                          type="url"
                          placeholder="https://..."
                          value={learnerOnboardingDraft.portalGuideVideo.url}
                          onChange={(e) =>
                            setLearnerOnboardingDraft((previous) => ({
                              ...previous,
                              portalGuideVideo: {
                                ...previous.portalGuideVideo,
                                url: e.target.value,
                              },
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="submit"
                      size="sm"
                      disabled={learnerOnboardingSaving}
                      className="text-[0.6875rem] bg-[var(--talent-primary)] hover:bg-[var(--talent-primary-dark)] text-white"
                    >
                      {learnerOnboardingSaving ? 'Saving...' : 'Save onboarding videos'}
                    </Button>
                    {learnerOnboardingMessage && (
                      <span className="text-[0.625rem] text-slate-500">
                        {learnerOnboardingMessage}
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="text-xs text-slate-600">
            Organize courses into categories such as Foundations, Ethics, Practicum,
            Community Support.
          </TabsContent>

          <TabsContent value="skills" className="text-xs text-slate-600">
            Configure skill and assessment settings, including AI-supported skill
            suggestions.
          </TabsContent>

          {/* Gamification and E-commerce tabs removed per product scope */}

          <TabsContent value="integrations" className="text-xs text-slate-600">
            Connect to messaging platforms, HR systems or partner portals.
          </TabsContent>

          <TabsContent value="security" className="text-xs text-slate-600">
            Configure security policies, MFA, password rules and data protection.
          </TabsContent>

          <TabsContent value="import-export" className="text-xs text-slate-600">
            Import or export users, enrollments and progress data.
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

