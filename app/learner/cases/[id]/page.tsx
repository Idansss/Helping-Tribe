'use client'

import { use } from 'react'
import { CaseStudyViewer } from '@/components/lms/CaseStudyViewer'

export default function LearnerCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  return (
    <div className="space-y-4 max-w-4xl">
      <CaseStudyViewer caseStudyId={id} />
    </div>
  )
}
