import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/brand/site-config'

export function LandingFooter() {
  return (
    <footer className="ht-footer">
      <div className="ht-footer-inner">
        <div className="ht-footer-top">
          <Link href="/" className="ht-footer-brand">
            <span>
              <Image src="/logo.png" alt="" width={48} height={48} />
            </span>
            <strong>
              Helping Tribe<small>ACADEMY</small>
            </strong>
          </Link>
          <p>
            For the heart that wants to help.
            <br />
            For the person you’re becoming.
          </p>
        </div>
        <div className="ht-footer-grid">
          <div className="ht-footer-statement">
            Learn with purpose.
            <br />
            <em>Grow with people.</em>
          </div>
          <nav aria-label="Explore the school">
            <h2>Explore</h2>
            {SITE_CONFIG.publicNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href.startsWith('#') ? `/${item.href}` : item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Portal access">
            <h2>Your next step</h2>
            <Link href="/apply">
              Start an application
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/student/login">Learner login</Link>
            <Link href="/mentor-login">Facilitator login</Link>
            <Link href="/staff/login">Administrator login</Link>
          </nav>
          <div>
            <h2>Let’s talk</h2>
            <a href={`mailto:${SITE_CONFIG.contact.email.value}`}>
              <Mail size={15} aria-hidden="true" />
              {SITE_CONFIG.contact.email.value}
            </a>
            <a href="tel:+2347030052021">
              <Phone size={15} aria-hidden="true" />
              {SITE_CONFIG.contact.phone.value}
            </a>
            <Link href="/contact">
              Contact support
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="ht-footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.organisation.name}. All
            rights reserved.
          </p>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
