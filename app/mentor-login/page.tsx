import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthFrame } from '@/components/auth/AuthFrame'
import { StaffLoginForm } from '@/app/staff/login/staff-login-form'
import { ORGANIZATION_NAME } from '@/lib/brand/program'

export const metadata: Metadata = { title: `Facilitator Login | ${ORGANIZATION_NAME}`, description: 'A little guidance from you can make a meaningful difference. Sign in to your facilitator workspace.', alternates: { canonical: '/mentor-login' } }

export default function MentorLoginPage() {
 return <AuthFrame title="Facilitator login" description="A little guidance from you can make a meaningful difference. Sign in to your facilitator workspace." roleLabel="Facilitator access" note={<>This area is for authorised facilitator and faculty accounts.</>} footer={<><Link href="/staff/login">Admin login</Link><Link href="/student/login">Learner login</Link><Link href="/forgot-password">Reset password</Link></>}><StaffLoginForm portal="mentor" /></AuthFrame>
}
