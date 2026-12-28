import type { ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { ScrollHeader } from '@/components/ui/scroll-header'

export function AuthFrame({
  title,
  description,
  roleLabel,
  children,
  note,
  footer,
}: {
  title: string
  description: string
  roleLabel: string
  children: ReactNode
  note?: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="auth-experience">
      <aside className="auth-story">
        <Link href="/" className="auth-brand">
          <span>
            <Image src="/logo.png" alt="" width={44} height={44} />
          </span>
          <strong>
            Helping Tribe<small>ACADEMY</small>
          </strong>
        </Link>
        <div className="auth-story-copy">
          <p className="experience-eyebrow">A COMMUNITY OF HELPERS</p>
          <h2>
            Learning that
            <br />
            stays with you.
          </h2>
          <p>
            A space to build your knowledge, find your people, and grow with
            purpose.
          </p>
        </div>
        <div className="auth-growth-visual">
          <div className="auth-landscape" aria-hidden="true" />
          <span>KNOWLEDGE. CARE. CONNECTION.</span>
        </div>
        <div className="auth-story-foot">
          <span>Small steps. Meaningful growth.</span>
          <Link href="/contact">
            We’re here to help
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </aside>
      <div className="auth-form-side">
        <ScrollHeader className="auth-form-nav">
          <Link href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to the academy
          </Link>
          <ThemeToggle />
        </ScrollHeader>
        <main id="main-content" className="auth-form-content">
          <span className="auth-role">
            <ShieldCheck size={15} aria-hidden="true" />
            {roleLabel}
          </span>
          <h1 data-page-title="">{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
          {note && <div className="auth-note">{note}</div>}
          {footer && <div className="auth-form-footer">{footer}</div>}
        </main>
        <p className="auth-fine-print">
          The Helping Tribe · A little more confident, every day.
        </p>
      </div>
    </div>
  )
}
