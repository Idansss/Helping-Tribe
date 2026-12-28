'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { OperationsDashboard } from '@/components/portal/OperationsDashboard'

export default function MentorDashboardPage() {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [unavailable, setUnavailable] = useState(false)
  const [mentorName, setMentorName] = useState<string>('Facilitator')
  const [coursesCount, setCoursesCount] = useState(0)
  const [assignedLearnersCount, setAssignedLearnersCount] = useState(0)
  const [completionRate, setCompletionRate] = useState(0)
  const [ethicsCompliancePct, setEthicsCompliancePct] = useState(0)
  const [peerCircleParticipationPct, setPeerCircleParticipationPct] =
    useState(0)
  const [supervisionHours, setSupervisionHours] = useState(0)
  const [recentCourses, setRecentCourses] = useState<
    { id: string; title: string; completionRate: number }[]
  >([])

  useEffect(() => {
    loadProfile()
  }, [])

  useEffect(() => {
    loadStats()
  }, [])

  async function loadProfile() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single()
      if (profile?.full_name) {
        setMentorName(profile.full_name)
      } else {
        setMentorName(user.email?.split('@')[0] || 'Facilitator')
      }
    } catch (error) {
      console.error('Error loading mentor profile', error)
    }
  }

  async function loadStats() {
    setLoading(true)
    setUnavailable(false)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const { count: modulesCount, error: modulesError } = await supabase
        .from('modules')
        .select('*', { count: 'exact', head: true })
      if (modulesError) throw modulesError
      setCoursesCount(modulesCount ?? 0)

      const { data: myCircles, error: circlesError } = await supabase
        .from('peer_circles')
        .select('id')
        .eq('created_by', user.id)
      if (circlesError) throw circlesError
      const circleIds = (myCircles ?? []).map((c: { id: string }) => c.id)

      let assignedCount = 0
      if (circleIds.length > 0) {
        const { data: members, error: membersError } = await supabase
          .from('peer_circle_members')
          .select('user_id')
          .in('circle_id', circleIds)
        if (membersError) throw membersError
        const uniqueUserIds = new Set(
          (members ?? []).map((m: { user_id: string }) => m.user_id)
        )
        assignedCount = uniqueUserIds.size
      }
      setAssignedLearnersCount(assignedCount)

      const { data: modulesData, error: moduleListError } = await supabase
        .from('modules')
        .select('id, week_number')
        .order('week_number', { ascending: true })
      if (moduleListError) throw moduleListError
      const totalModules = modulesData?.length ?? 0
      const ethicsWeekNumbers = [3, 4, 5]
      const ethicsModuleIds = (modulesData ?? [])
        .filter((m: { week_number: number }) =>
          ethicsWeekNumbers.includes(m.week_number)
        )
        .map((m: { id: string }) => m.id)

      const { data: allProgress, error: progressError } = await supabase
        .from('module_progress')
        .select('user_id, module_id, is_completed')
      if (progressError) throw progressError
      const progressList = (allProgress ?? []) as {
        user_id: string
        module_id: string
        is_completed: boolean
      }[]

      const { data: studentProfiles, error: studentsError } = await supabase
        .from('profiles')
        .select('id')
        .eq('role', 'student')
      if (studentsError) throw studentsError
      const studentIds = new Set(
        (studentProfiles ?? []).map((p: { id: string }) => p.id)
      )
      const totalExpected = studentIds.size * totalModules
      let completedTotal = 0
      let ethicsCompleted = 0
      const ethicsExpected = studentIds.size * ethicsModuleIds.length
      const completedByUser = new Set<string>()
      progressList.forEach((p) => {
        if (!studentIds.has(p.user_id)) return
        if (p.is_completed) {
          completedTotal += 1
          if (ethicsModuleIds.includes(p.module_id)) ethicsCompleted += 1
          completedByUser.add(p.user_id)
        }
      })
      const overallPct =
        totalExpected > 0
          ? Math.round((completedTotal / totalExpected) * 10000) / 100
          : 0
      setCompletionRate(overallPct)
      const ethicsPct =
        ethicsExpected > 0
          ? Math.round((ethicsCompleted / ethicsExpected) * 100)
          : 0
      setEthicsCompliancePct(ethicsPct)

      const { data: distinctMembers, error: participationError } =
        await supabase.from('peer_circle_members').select('user_id')
      if (participationError) throw participationError
      const uniqueInCircle = new Set(
        (distinctMembers ?? []).map((m: { user_id: string }) => m.user_id)
      )
      const studentsInCircle = [...uniqueInCircle].filter((id) =>
        studentIds.has(id)
      ).length
      const participationPct =
        studentIds.size > 0
          ? Math.round((studentsInCircle / studentIds.size) * 100)
          : 0
      setPeerCircleParticipationPct(participationPct)

      let sessionsCount = 0
      if (circleIds.length > 0) {
        const { count, error: sessionsError } = await supabase
          .from('peer_circle_sessions')
          .select('*', { count: 'exact', head: true })
          .in('circle_id', circleIds)
        if (sessionsError) throw sessionsError
        sessionsCount = count ?? 0
      }
      setSupervisionHours(sessionsCount)

      const { data: modRows, error: recentModulesError } = await supabase
        .from('modules')
        .select('id, title')
        .order('week_number', { ascending: true })
        .limit(5)
      if (recentModulesError) throw recentModulesError
      const completionByModule: Record<string, number> = {}
      if (progressList.length > 0 && modRows?.length) {
        const byMod: Record<string, { done: number; total: number }> = {}
        progressList.forEach((p) => {
          if (!byMod[p.module_id]) byMod[p.module_id] = { done: 0, total: 0 }
          byMod[p.module_id].total += 1
          if (p.is_completed) byMod[p.module_id].done += 1
        })
        modRows.forEach((m: { id: string }) => {
          const g = byMod[m.id]
          completionByModule[m.id] =
            g && g.total > 0 ? Math.round((g.done / g.total) * 100) : 0
        })
      }
      setRecentCourses(
        (modRows ?? []).map((m: { id: string; title: string }) => ({
          id: m.id,
          title: m.title,
          completionRate: completionByModule[m.id] ?? 0,
        }))
      )
    } catch (e) {
      console.error('Error loading mentor stats', e)
      setUnavailable(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <OperationsDashboard
      role="mentor"
      name={mentorName}
      loading={loading}
      unavailable={unavailable}
      onRetry={() => void loadStats()}
      courses={recentCourses}
      metrics={{
        learners: assignedLearnersCount,
        modules: coursesCount,
        completion: completionRate,
        ethics: ethicsCompliancePct,
        participation: peerCircleParticipationPct,
        supervisionSessions: supervisionHours,
      }}
    />
  )
}
