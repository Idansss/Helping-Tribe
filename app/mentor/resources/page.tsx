'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ResourceDirectory } from '@/components/lms/ResourceDirectory'
import { WeeklyDocuments } from '@/components/lms/WeeklyDocuments'
import { PageIntro } from '@/components/ui/page-intro'


export default function MentorResourcesPage() {
  return (
    <div className="space-y-4">
      <PageIntro  eyebrow="Your facilitator workspace" title={<>Resources</>} description={<>Same Resource Directory as learners: referral contacts (emergency, mental health, hospitals, NGOs). Admins add and edit resources from the admin portal.</>} />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base">Resource Directory</CardTitle>
          <CardDescription>
            Search and filter; share links or contacts with learners as needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResourceDirectory />
        </CardContent>
      </Card>
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base">Weekly Course Documents</CardTitle>
          <CardDescription>
            Course materials for each week of the program. Share links or download for use with learners.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WeeklyDocuments />
        </CardContent>
      </Card>
    </div>
  )
}
