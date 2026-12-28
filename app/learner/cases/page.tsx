'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CaseStudyBank } from '@/components/lms/CaseStudyBank'
import { PageIntro } from '@/components/ui/page-intro'


export default function LearnerCasesPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <PageIntro  eyebrow="Your toolkit" title={<>Case Studies</>} description={<>Locally relevant scenarios—displaced adolescents, widows facing grief, and more—for you to practice assessment and response. Use the Case Study Bank as part of your toolkit for real-world helping.</>} />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base">Case Study Bank</CardTitle>
          <CardDescription>
            Search and filter by difficulty. Complete scenarios and reflect in your journal or discussions. Admins and mentors add case studies from their portals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CaseStudyBank />
        </CardContent>
      </Card>
    </div>
  )
}
