"use client"

import Link from 'next/link'
import { ArrowDown, ArrowRight, BookmarkPlus } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/brand/site-config'
import { PortalAccessPanel } from './PortalAccessPanel'
import { RegistrationStatusBadge } from './RegistrationStatusBadge'
import type { RegistrationStatus } from './useRegistrationStatus'

export function AdmissionsHero({ status, message, onRetry }: { status: RegistrationStatus; message: string; onRetry: () => void }) {
  return (
    <section className="admissions-hero" aria-labelledby="admissions-title">
      <div className="admissions-landscape" aria-hidden="true" />
      <div className="admissions-hero-grid">
        <div className="admissions-intro">
          <Link href="/" className="admissions-back">Helping Tribe Academy</Link>
          <h1 id="admissions-title" data-page-title="">Begin your journey into <em>skilled, ethical helping.</em></h1>
          <p>Apply to {SITE_CONFIG.organisation.schoolName}, then access the appropriate learner or staff portal once approved.</p>
          <RegistrationStatusBadge status={status} message={message} onRetry={onRetry} className="admissions-status" />
          <div className="admissions-actions">
            {status === 'open' ? <a href="#application-form" className="ht-button ht-button-primary">Start your application<ArrowRight size={18} aria-hidden="true" /></a> : <button className="ht-button ht-button-primary" disabled>{status === 'loading' ? 'Checking availability…' : 'Application not available'}</button>}
            <Link href="/apply/resume" className="admissions-resume"><BookmarkPlus size={17} aria-hidden="true" />Resume a saved application</Link>
          </div>
          <a href="#applicant-journey" className="admissions-next">See how it works<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <PortalAccessPanel />
      </div>
    </section>
  )
}
