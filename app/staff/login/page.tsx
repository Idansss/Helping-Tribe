import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthFrame } from '@/components/auth/AuthFrame'
import { StaffLoginForm } from './staff-login-form'
import { ORGANIZATION_NAME } from '@/lib/brand/program'

export const metadata: Metadata = { title: `Admin Login | ${ORGANIZATION_NAME}`, description: 'Sign in to look after your people, your programme, and the details that keep the tribe moving.', alternates: { canonical: '/staff/login' } }

export default function AdminLoginPage() {
 return <AuthFrame title="Admin login" description="Sign in to look after your people, your programme, and the details that keep the tribe moving." roleLabel="Administrator access" note={<>This area is for authorised administrator accounts.</>} footer={<><Link href="/mentor-login">Facilitator login</Link><Link href="/student/login">Learner login</Link><Link href="/forgot-password">Reset password</Link></>}><StaffLoginForm portal="admin" /></AuthFrame>
}
