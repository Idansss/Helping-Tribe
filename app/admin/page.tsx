'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { OperationsDashboard } from '@/components/portal/OperationsDashboard'

type DashboardMetrics = {
  activeLearners: number
  activeMentors: number
  pendingApplicants: number
  completionRate: number
  ethicsCompliant: number
  peerCircles: number
  coursesCount: number
  recentLogins: number
  recentCompletions: number
}

const INITIAL_METRICS: DashboardMetrics = {
  activeLearners: 0,
  activeMentors: 0,
  pendingApplicants: 0,
  completionRate: 0,
  ethicsCompliant: 0,
  peerCircles: 0,
  coursesCount: 0,
  recentLogins: 0,
  recentCompletions: 0,
}

function getCount(result: PromiseSettledResult<any>) {
  if (result.status !== 'fulfilled' || result.value?.error) {
    return 0
  }

  return result.value.count ?? 0
}

function getRows<T>(result: PromiseSettledResult<any>) {
  if (result.status !== 'fulfilled' || result.value?.error) {
    return [] as T[]
  }

  return (result.value.data ?? []) as T[]
}

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true)
  const [unavailable, setUnavailable] = useState(false)
  const [adminName, setAdminName] = useState('Admin')
  const [metrics, setMetrics] = useState<DashboardMetrics>(INITIAL_METRICS)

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
      } = await supabase.auth.getUser()

      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name')
          .eq('id', user.id)
          .maybeSingle()

        const resolvedName =
          profile?.full_name?.trim() ||
          user.user_metadata?.full_name ||
          user.email?.split('@')[0] ||
          'Admin'

        setAdminName(resolvedName)
      }

      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      const recentSince = sevenDaysAgo.toISOString()

      const results = await Promise.allSettled([
        supabase
          .from('profiles')
          .select('id', { count: 'exact' })
          .eq('role', 'student'),
        supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true })
          .in('role', ['mentor', 'faculty']),
        supabase
          .from('applicants')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'PENDING'),
        supabase
          .from('peer_circles')
          .select('id', { count: 'exact', head: true }),
        supabase.from('modules').select('id', { count: 'exact', head: true }),
        supabase
          .from('modules')
          .select('id')
          .order('week_number', { ascending: true }),
        supabase
          .from('module_progress')
          .select('user_id, module_id, is_completed'),
        supabase.from('modules').select('id, week_number'),
        supabase
          .from('user_activity')
          .select('id', { count: 'exact', head: true })
          .eq('activity_type', 'login')
          .gte('created_at', recentSince),
        supabase
          .from('user_activity')
          .select('id', { count: 'exact', head: true })
          .in('activity_type', ['quiz_complete', 'assignment_submit'])
          .gte('created_at', recentSince),
      ])

      setUnavailable(
        results.some(
          (result) => result.status === 'rejected' || result.value?.error
        )
      )

      const studentProfiles = getRows<{ id: string }>(results[0])
      const mentorCount = getCount(results[1])
      const pendingApplicants = getCount(results[2])
      const peerCircles = getCount(results[3])
      const coursesCount = getCount(results[4])
      const modules = getRows<{ id: string }>(results[5])
      const progressRows = getRows<{
        user_id: string
        module_id: string
        is_completed: boolean
      }>(results[6])
      const modulesWithWeek = getRows<{ id: string; week_number: number }>(
        results[7]
      )
      const recentLogins = getCount(results[8])
      const recentCompletions = getCount(results[9])

      const studentIds = new Set(studentProfiles.map((profile) => profile.id))
      const totalExpectedCompletions = studentIds.size * modules.length

      let completedModules = 0
      for (const row of progressRows) {
        if (row.is_completed && studentIds.has(row.user_id)) {
          completedModules += 1
        }
      }

      const completionRate =
        totalExpectedCompletions > 0
          ? Math.round((completedModules / totalExpectedCompletions) * 100)
          : 0

      const ethicsModuleIds = new Set(
        modulesWithWeek
          .filter((row) => [3, 4, 5].includes(row.week_number))
          .map((row) => row.id)
      )

      const totalExpectedEthics = studentIds.size * ethicsModuleIds.size
      let completedEthics = 0

      for (const row of progressRows) {
        if (
          row.is_completed &&
          studentIds.has(row.user_id) &&
          ethicsModuleIds.has(row.module_id)
        ) {
          completedEthics += 1
        }
      }

      const ethicsCompliant =
        totalExpectedEthics > 0
          ? Math.round((completedEthics / totalExpectedEthics) * 100)
          : 0

      setMetrics({
        activeLearners: studentProfiles.length,
        activeMentors: mentorCount,
        pendingApplicants,
        completionRate,
        ethicsCompliant,
        peerCircles,
        coursesCount,
        recentLogins,
        recentCompletions,
      })
    } catch (error) {
      console.error('Error loading admin dashboard', error)
      setMetrics(INITIAL_METRICS)
      setUnavailable(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <OperationsDashboard
      role="admin"
      name={adminName}
      loading={loading}
      unavailable={unavailable}
      onRetry={() => void loadDashboard()}
      metrics={{
        learners: metrics.activeLearners,
        mentors: metrics.activeMentors,
        applicants: metrics.pendingApplicants,
        modules: metrics.coursesCount,
        completion: metrics.completionRate,
        ethics: metrics.ethicsCompliant,
        circles: metrics.peerCircles,
        logins: metrics.recentLogins,
        recentCompletions: metrics.recentCompletions,
      }}
    />
  )
}
