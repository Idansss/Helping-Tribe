'use client'

import Link from 'next/link'
import {
  ArrowUpRight,
  Backpack,
  BookOpen,
  FileText,
  FolderOpen,
  HeartHandshake,
} from 'lucide-react'
import { PageIntro } from '@/components/ui/page-intro'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ResourceDirectory } from './ResourceDirectory'
import { WeeklyDocuments } from './WeeklyDocuments'
import { QuickReferenceTools } from './QuickReferenceTools'

export function LearnerResourceWorkspace() {
  return (
    <div className="experience-library">
      <PageIntro
        eyebrow="YOUR TOOLKIT"
        title="A little knowledge, close at hand."
        description="Find helpful contacts, return to your course documents, and keep practical guides ready for the moments that matter."
        action={
          <Link href="/learner/backpack" className="experience-secondary-link">
            <Backpack size={17} aria-hidden="true" />
            My backpack
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />
      <div className="experience-library-grid">
        <section className="experience-library-main">
          <Tabs defaultValue="directory">
            <TabsList aria-label="Resource collection">
              <TabsTrigger value="directory">
                <FolderOpen size={16} aria-hidden="true" />
                Directory
              </TabsTrigger>
              <TabsTrigger value="documents">
                <FileText size={16} aria-hidden="true" />
                Course documents
              </TabsTrigger>
              <TabsTrigger value="guides">
                <BookOpen size={16} aria-hidden="true" />
                Practical guides
              </TabsTrigger>
            </TabsList>
            <TabsContent value="directory">
              <div className="experience-section-heading">
                <h2>Your support directory</h2>
                <p>
                  Browse contacts and support organisations. Save useful
                  resources to your backpack.
                </p>
              </div>
              <ResourceDirectory />
            </TabsContent>
            <TabsContent value="documents">
              <div className="experience-section-heading">
                <h2>Keep your learning close</h2>
                <p>
                  Return to the documents supporting each week of your
                  programme.
                </p>
              </div>
              <WeeklyDocuments />
            </TabsContent>
            <TabsContent value="guides" id="quick-reference-tools">
              <div className="experience-section-heading">
                <h2>Practical tools for thoughtful helping</h2>
                <p>
                  One-page guides to support your learning and everyday
                  practice.
                </p>
              </div>
              <QuickReferenceTools />
            </TabsContent>
          </Tabs>
        </section>
        <aside className="experience-library-aside">
          <div>
            <Backpack size={28} aria-hidden="true" />
            <p className="experience-eyebrow">YOUR PERSONAL COLLECTION</p>
            <h2>
              Good resources.
              <br />
              Right where you need them.
            </h2>
            <p>
              Build a collection that grows with you. Use the save button on a
              resource to keep it in your backpack.
            </p>
            <Link href="/learner/backpack">
              Open my backpack
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="experience-library-help">
            <HeartHandshake size={24} aria-hidden="true" />
            <h3>Need a little direction?</h3>
            <p>Your mentor can help you find the right place to start.</p>
            <Link href="/learner/messages">
              Ask your mentor
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
