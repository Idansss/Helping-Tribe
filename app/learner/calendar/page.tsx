'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { WeeklyCalendar } from '@/components/lms/WeeklyCalendar'
import { PageIntro } from '@/components/ui/page-intro'


export default function LearnerCalendarPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <PageIntro  eyebrow="Your learning space" title={<>Calendar</>} description={<>Your weekly schedule: independent study, Peer Learning Circles, facilitator-led sessions, quizzes, and assignment due dates. Stay on track for 80% attendance and on-time submissions.</>} />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base">My events</CardTitle>
          <CardDescription>
            Discussion prompts, peer circles, facilitator sessions, wrap-ups, and assignment due dates. Admins and mentors manage the schedule from their portals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WeeklyCalendar />
        </CardContent>
      </Card>
    </div>
  )
}
