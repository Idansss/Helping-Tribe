import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthFrame } from '@/components/auth/AuthFrame'
import { StudentLoginForm } from './student-login-form'
import { PROGRAM_FULL_NAME } from '@/lib/brand/program'

export const metadata: Metadata = { title: `Student Login | ${PROGRAM_FULL_NAME}`, description: 'Your learning space is ready. Enter your matric number and password to continue.', alternates: { canonical: '/student/login' } }

export default function StudentLoginPage() {
 return <AuthFrame title="Learner login" description="Your learning space is ready. Enter your matric number and password to continue." roleLabel="Learner access" note={<><strong>Setting up your account?</strong> Complete your payment and use the one-time setup link sent after approval.</>} footer={<><Link href="/apply">Start an application</Link><Link href="/mentor-login">Facilitator login</Link><Link href="/staff/login">Admin login</Link><Link href="/contact">Get help</Link></>}><StudentLoginForm /></AuthFrame>
}
