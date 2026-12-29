import type { Metadata } from 'next'
import { LearningRoomLanding } from '@/components/landing/learning-room/LearningRoomLanding'
import './learning-room.css'
import { JsonLd } from '@/components/json-ld'
import { courseJsonLd } from '@/lib/brand/structured-data'
import { PROGRAM_FULL_NAME, SCHOOL_NAME } from '@/lib/brand/program'

export const metadata: Metadata = {
  title: `${SCHOOL_NAME} | Admissions Overview`,
  description: `Explore ${PROGRAM_FULL_NAME}, see how admissions work, and start your application when ready.`,
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={courseJsonLd()} />
      <LearningRoomLanding />
    </>
  )
}
