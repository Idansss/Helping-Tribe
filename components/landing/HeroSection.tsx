import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Users,
} from 'lucide-react'
import { GrowthBloom } from '@/components/portal/DashboardKit'
import { SITE_CONFIG } from '@/lib/brand/site-config'

export function HeroSection() {
  return (
    <section data-hero className="public-hero">
      <div className="public-hero-grid">
        <div className="public-hero-copy">
          <p className="experience-eyebrow">
            COUNSELLING · POSITIVE PSYCHOLOGY · SUPPORTED PRACTICE
          </p>
          <h1 data-page-title="">
            Learn to help.
            <br />
            Grow with <em>purpose.</em>
          </h1>
          <p>
            {SITE_CONFIG.organisation.schoolName} is a guided learning community
            for people building ethical, practical helping skills in Nigerian
            and African contexts.
          </p>
          <div className="public-hero-actions">
            <Link href="/apply" className="experience-primary-link">
              Start your application
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link href="#curriculum" className="experience-secondary-link">
              Explore the programme
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <Link href="/student/login" className="public-hero-login">
            Already part of the tribe? Open your portal
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="public-hero-art">
          <span className="public-hero-art-caption">
            THE HELPING TRIBE
            <br />
            LEARN. CONNECT. GROW.
          </span>
          <GrowthBloom />
          <div className="public-hero-art-note">
            <HeartHandshake size={22} aria-hidden="true" />
            <span>
              Good people.
              <br />
              <strong>Meaningful progress.</strong>
            </span>
          </div>
        </div>
        <div className="public-hero-proof">
          <div>
            <BookOpen size={20} aria-hidden="true" />
            <span>
              <strong>
                {SITE_CONFIG.programme.durationWeeks.value} guided weeks
              </strong>
              <small>A structured learning journey</small>
            </span>
          </div>
          <div>
            <HeartHandshake size={20} aria-hidden="true" />
            <span>
              <strong>9 practice-led modules</strong>
              <small>Build skills you can put to work</small>
            </span>
          </div>
          <div>
            <Users size={20} aria-hidden="true" />
            <span>
              <strong>An online community</strong>
              <small>Supported by peers and facilitators</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
