'use client'

import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Settings2,
  Users,
  BookOpen,
  FileBarChart2,
  FileText,
} from 'lucide-react'

interface QuickAction {
  label: string
  icon: ReactNode
  href: string
}

const ACTIONS: QuickAction[] = [
  {
    label: 'Add user',
    icon: <Users className="h-4 w-4" />,
    href: '/admin/users',
  },
  {
    label: 'Add course',
    icon: <BookOpen className="h-4 w-4" />,
    href: '/admin/courses',
  },
  {
    label: 'Portal settings',
    icon: <Settings2 className="h-4 w-4" />,
    href: '/admin/settings',
  },
  {
    label: 'Review applicants',
    icon: <FileText className="h-4 w-4" />,
    href: '/admin/applicants',
  },
  {
    label: 'Custom reports',
    icon: <FileBarChart2 className="h-4 w-4" />,
    href: '/admin/reports',
  },
]

export function QuickActions() {
  const router = useRouter()

  return (
    <div className="space-y-3 rounded-xl border border-border bg-muted/45 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-foreground">
          Quick actions
        </h2>
        <span className="text-[0.6875rem] text-muted-foreground">
          9-week counseling program admin
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {ACTIONS.map(action => (
          <Button
            key={action.label}
            variant="outline"
            size="sm"
            className="w-full justify-start gap-2 border-border bg-background text-xs text-foreground hover:bg-accent"
            onClick={() => router.push(action.href)}
          >
            {action.icon}
            <span className="truncate">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}

