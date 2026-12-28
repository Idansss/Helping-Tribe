import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { LearningSculpture } from './LearningSculpture'
import { SITE_CONFIG } from '@/lib/brand/site-config'

export function HeroSection() {
  return (
    <section data-hero className="ht-hero" aria-labelledby="hero-heading">
      <div className="ht-hero-landscape" aria-hidden="true" />
      <div className="ht-hero-wash" aria-hidden="true" />
      <div className="ht-hero-content">
        <p className="ht-kicker ht-hero-kicker">
          <span /> THE HELPING TRIBE · HELP FOUNDATIONS
        </p>
        <h1 id="hero-heading">
          The heart to help.
          <br />
          <em>The skills to make it matter.</em>
        </h1>
        <p className="ht-hero-description">
          A nine-week journey in counselling and positive psychology.
          <br className="ht-desktop-break" /> Learn with purpose. Practise with
          care. Grow together.
        </p>
        <div className="ht-actions">
          <Link href="/apply" className="ht-button ht-button-primary">
            Start your journey
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="#experience" className="ht-button ht-button-secondary">
            Explore the experience
            <ArrowDown size={17} aria-hidden="true" />
          </Link>
        </div>
        <LearningSculpture />
        <ul className="ht-hero-facts" aria-label="Programme at a glance">
          <li>
            <Check size={14} aria-hidden="true" />
            {SITE_CONFIG.programme.durationWeeks.value} guided weeks
          </li>
          <li>
            <Check size={14} aria-hidden="true" />
            Online learning
          </li>
          <li>
            <Check size={14} aria-hidden="true" />A community beside you
          </li>
        </ul>
      </div>
      <div className="ht-hero-bottom">
        <p>
          For the people
          <br />
          <strong>who care for people.</strong>
        </p>
        <Link href="/student/login">
          Already part of the tribe?
          <span>
            Open your portal
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  )
}
