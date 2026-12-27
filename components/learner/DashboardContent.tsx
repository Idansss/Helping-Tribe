'use client'

import { useEffect, useState } from 'react'
import { LearnerOnboardingVideos } from '@/components/lms/LearnerOnboardingVideos'
import { DashboardSkeleton } from '@/components/lms/LoadingSkeletons'
import {
  LearnerDashboard,
  type LearnerModule,
} from '@/components/portal/LearnerDashboard'
import { DashboardNotice } from '@/components/portal/DashboardKit'
import { createClient } from '@/lib/supabase/client'
import {
  currentJourneyModule,
  journeyPercent,
} from '@/lib/portal/learner-journey'

export function DashboardContent() {
  const [learnerName, setLearnerName] = useState('Learner')
  const [modules, setModules] = useState<LearnerModule[]>([])
  const [currentModuleId, setCurrentModuleId] = useState<string>()
  const [moduleProgress, setModuleProgress] = useState(0)
  const [journalCount, setJournalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [unavailable, setUnavailable] = useState(false)
  const [isPeerCircleMember, setIsPeerCircleMember] = useState(false)

  useEffect(() => {
    void loadDashboard()
  }, [])

  async function loadDashboard() {
    setLoading(true)
    setUnavailable(false)
    try {
      const supabase = createClient()
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()
      if (authError) throw authError
      if (!user) return
      const results = await Promise.all([
        supabase
          .from('profiles')
          .select('full_name')
          .eq('id', user.id)
          .maybeSingle(),
        supabase
          .from('modules')
          .select('id, title, week_number')
          .order('week_number', { ascending: true }),
        supabase
          .from('module_progress')
          .select('module_id, is_completed')
          .eq('user_id', user.id),
        supabase
          .from('learning_journals')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),
        supabase
          .from('peer_circle_members')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),
      ])
      const [profile, moduleResult, progress, journals, circles] = results
      if (results.some((result) => result.error)) setUnavailable(true)
      setLearnerName(
        profile.data?.full_name || user.user_metadata?.full_name || 'Learner'
      )
      setJournalCount(journals.count ?? 0)
      setIsPeerCircleMember((circles.count ?? 0) > 0)
      const completed = new Set(
        (progress.data ?? [])
          .filter((row) => row.is_completed)
          .map((row) => row.module_id)
      )
      const nextModules = (moduleResult.data ?? []).map((module) => ({
        ...module,
        completed: completed.has(module.id),
      }))
      setModules(nextModules)
      // Manual unlocks can produce non-consecutive completions. Continue the first unfinished module.
      const current = currentJourneyModule(nextModules)
      setCurrentModuleId(current?.id)
      setModuleProgress(current?.completed ? 100 : 0)
      if (current && !current.completed) {
        const { data: lessons, error: lessonError } = await supabase
          .from('lessons')
          .select('id')
          .eq('module_id', current.id)
        if (lessonError) throw lessonError
        if (lessons?.length) {
          const { data: lessonProgress, error } = await supabase
            .from('user_progress')
            .select('lesson_id, is_completed')
            .eq('user_id', user.id)
            .in(
              'lesson_id',
              lessons.map((lesson) => lesson.id)
            )
          if (error) throw error
          setModuleProgress(
            Math.min(
              100,
              Math.round(
                ((lessonProgress ?? []).filter((row) => row.is_completed)
                  .length /
                  lessons.length) *
                  100
              )
            )
          )
        }
      }
    } catch (error) {
      console.error('Error loading learner dashboard', error)
      setUnavailable(true)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <DashboardSkeleton />
  const currentWeek =
    modules.find((module) => module.id === currentModuleId)?.week_number ?? 1
  const overallPercent = journeyPercent(modules, moduleProgress)
  return (
    <>
      {unavailable && (
        <DashboardNotice retry={() => void loadDashboard()}>
          Some learning information couldn’t be loaded. Please try again.
        </DashboardNotice>
      )}
      <LearnerDashboard
        name={learnerName}
        unavailable={unavailable}
        currentWeek={currentWeek}
        currentModuleId={currentModuleId}
        moduleProgress={moduleProgress}
        overallPercent={overallPercent}
        journalCount={journalCount}
        isPeerCircleMember={isPeerCircleMember}
        modules={modules}
        onboarding={
          <LearnerOnboardingVideos
            title="New here? Start with a little guidance."
            description="A short introduction to your programme and your learning space."
          />
        }
      />
    </>
  )
}
