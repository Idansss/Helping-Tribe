import { ScrollHeader } from '@/components/ui/scroll-header'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function PublicUtilityFrame({ children }: { children: ReactNode }) {
  return (
    <div className="public-utility">
      <ScrollHeader className="public-utility-header">
        <Link href="/" className="auth-brand">
          <span>
            <Image src="/logo.png" alt="" width={44} height={44} />
          </span>
          <strong>
            Helping Tribe<small>ACADEMY</small>
          </strong>
        </Link>
        <div>
          <Link href="/" className="public-utility-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to the academy
          </Link>
          <ThemeToggle />
        </div>
      </ScrollHeader>
      <main id="main-content" className="public-utility-content">
        {children}
      </main>
      <footer className="public-utility-footer">
        <p>A little support for your next step.</p>
        <nav aria-label="Support and policies">
          <Link href="/contact">
            Get help
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </footer>
    </div>
  )
}
