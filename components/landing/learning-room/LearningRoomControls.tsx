'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { ScrollHeader } from '@/components/ui/scroll-header'
import { SITE_CONFIG } from '@/lib/brand/site-config'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function LearningRoomNav() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const dark = mounted && resolvedTheme === 'dark'

  return (
    <ScrollHeader className="lr-header">
      <div className="lr-wrap lr-nav">
        <Link className="lr-brand" href="/">
          <Image src="/logo.png" width={52} height={52} alt="" priority />
          <span>
            The Helping Tribe
            <small>School of Counselling &amp; Positive Psychology</small>
          </span>
        </Link>
        <nav className="lr-desktop-nav" aria-label="Public navigation">
          {SITE_CONFIG.publicNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="lr-nav-end">
          <button
            className="lr-icon-button"
            type="button"
            onClick={() => setTheme(dark ? 'light' : 'dark')}
            aria-label={dark ? 'Use light appearance' : 'Use dark appearance'}
            aria-pressed={dark}
          >
            {dark ? (
              <Sun size={20} aria-hidden="true" />
            ) : (
              <Moon size={20} aria-hidden="true" />
            )}
          </button>
          <Link className="lr-desktop-login" href="/student/login">
            Learner login
          </Link>
          <Dialog>
            <DialogTrigger asChild>
              <button
                className="lr-icon-button lr-menu-trigger"
                type="button"
                aria-label="Open navigation menu"
              >
                <Menu size={22} aria-hidden="true" />
              </button>
            </DialogTrigger>
            <DialogContent className="lr-menu">
              <DialogHeader>
                <DialogTitle>Explore Helping Tribe</DialogTitle>
                <DialogDescription>
                  Programme information and access to your portal.
                </DialogDescription>
              </DialogHeader>
              <nav aria-label="Mobile public navigation">
                {SITE_CONFIG.publicNavigation.map((item) => (
                  <DialogClose asChild key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </DialogClose>
                ))}
              </nav>
              <div className="lr-menu-portals">
                <DialogClose asChild>
                  <Link className="lr-button" href="/apply">
                    Start an application
                  </Link>
                </DialogClose>
                <DialogClose asChild>
                  <Link href="/apply/resume">Resume an application</Link>
                </DialogClose>
                <DialogClose asChild>
                  <Link href="/student/login">Learner login</Link>
                </DialogClose>
                <DialogClose asChild>
                  <Link href="/mentor-login">Facilitator login</Link>
                </DialogClose>
                <DialogClose asChild>
                  <Link href="/staff/login">Administrator login</Link>
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </ScrollHeader>
  )
}

/** The only authored motion moment: an intentional, reversible note opening. */
export function ReflectionNote() {
  const [open, setOpen] = useState(false)
  return (
    <div className="lr-practice">
      <div>
        <h3>
          From a conversation
          <br />
          to a reflection
        </h3>
        <p>
          Use your private learning journal to connect new ideas with your
          experience, questions and developing approach to helping.
        </p>
        <p className="lr-meta">Illustrative prompt, not a learner’s journal</p>
        <button
          className="lr-note-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="lr-reflection-prompt"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close reflection note' : 'Open reflection note'}
        </button>
      </div>
      <div className="lr-note" data-open={open}>
        <div
          className="lr-note-prompt"
          id="lr-reflection-prompt"
          aria-hidden={!open}
        >
          <p>After listening</p>
          <h3>What did I hear?</h3>
          <p>Where did I make assumptions?</p>
          <p>What needs more care?</p>
        </div>
        <div className="lr-note-cover" aria-hidden="true">
          <span>After listening</span>
          <strong>
            Make space
            <br />
            for reflection.
          </strong>
        </div>
      </div>
    </div>
  )
}
