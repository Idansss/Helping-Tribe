'use client'

import { ScrollHeader } from '@/components/ui/scroll-header'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import {
  ChevronDown,
  LogOut,
  Menu,
  PanelLeft,
  Settings,
  UserRound,
} from 'lucide-react'
import { PortalSearch } from './PortalSearch'
import { ThemeToggle } from '@/components/theme-toggle'
import { NotificationBell } from '@/components/lms/NotificationBell'
import { createClient } from '@/lib/supabase/client'
import {
  PORTAL_PROFILE_UPDATED_EVENT,
  readPortalProfileCache,
  writePortalProfileCache,
} from '@/lib/portal-profile-cache'
import {
  getPortalPageMeta,
  PORTAL_CONFIG,
  type PortalRole,
} from './portal-config'

type PortalHeaderProps = {
  role: PortalRole
  collapsed: boolean
  onToggleCollapsed: () => void
  onOpenMobileNavigation: () => void
}

type ProfileState = { name: string; avatar: string | null }

export function PortalHeader({
  role,
  collapsed,
  onToggleCollapsed,
  onOpenMobileNavigation,
}: PortalHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const config = PORTAL_CONFIG[role]
  const meta = getPortalPageMeta(role, pathname)
  const [profile, setProfile] = useState<ProfileState>({
    name: config.fallbackName,
    avatar: null,
  })
  useEffect(() => {
    let active = true
    const supabase = createClient()

    async function loadProfile() {
      const stored = readPortalProfileCache(config.storageKey)

      if (active && (stored.name || stored.avatar)) {
        setProfile({
          name: stored.name || config.fallbackName,
          avatar: stored.avatar || null,
        })
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from('profiles')
        .select('full_name, avatar_url')
        .eq('id', user.id)
        .maybeSingle()
      if (!active) return

      const next = {
        name:
          data?.full_name?.trim() ||
          stored.name ||
          user.user_metadata?.full_name ||
          config.fallbackName,
        avatar: data?.avatar_url?.trim() || stored.avatar || null,
      }
      setProfile(next)
      // Keep header cache aligned with the database (silent to avoid reload loops).
      if (next.name || next.avatar) {
        writePortalProfileCache(
          config.storageKey,
          { name: next.name, avatar: next.avatar },
          { silent: true }
        )
      }
    }

    function onProfileUpdated(event: Event) {
      const detail = (event as CustomEvent<{ storageKey?: string }>).detail
      if (detail?.storageKey && detail.storageKey !== config.storageKey) return
      void loadProfile()
    }

    void loadProfile()
    window.addEventListener(PORTAL_PROFILE_UPDATED_EVENT, onProfileUpdated)
    return () => {
      active = false
      window.removeEventListener(PORTAL_PROFILE_UPDATED_EVENT, onProfileUpdated)
    }
  }, [config.fallbackName, config.storageKey])

  return (
    <ScrollHeader className="portal-header sticky top-0 z-40">
      <div className="flex h-[4.5rem] items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:px-6">
        <button
          type="button"
          onClick={onOpenMobileNavigation}
          className="grid size-11 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:hidden"
          aria-label="Open navigation"
          aria-haspopup="dialog"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onToggleCollapsed}
          className="hidden size-11 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:grid"
          aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          id="portal-navigation-toggle"
          aria-expanded={!collapsed}
        >
          <PanelLeft className="size-5" aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1 sm:flex-none sm:max-w-[21rem]">
          <p className="portal-header-workspace">{config.workspaceLabel}</p>
          <p className="portal-header-page">{meta.title}</p>
        </div>

        <PortalSearch role={role} />

        <div className="portal-header-actions flex shrink-0 items-center gap-1.5 sm:gap-2">


          <ThemeToggle />
          <NotificationBell
            className="relative grid size-11 place-items-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:bg-accent"
            iconSize="sm"
          />

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="flex h-11 max-w-[11rem] items-center gap-2 rounded-full border border-border bg-background/70 p-1 pr-2.5 text-foreground transition-colors hover:bg-accent"
                aria-label="Open profile menu"
              >
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {profile.avatar ? (
                    <img
                      src={profile.avatar}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    profile.name.charAt(0).toUpperCase()
                  )}
                </span>
                <span className="hidden min-w-0 truncate text-xs font-semibold sm:block">
                  {profile.name}
                </span>
                <ChevronDown
                  className="hidden size-3 shrink-0 text-muted-foreground sm:block"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="ht-dropdown-surface portal-floating z-[70] min-w-56 overflow-hidden rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
              >
                <div className="px-3 py-2">
                  <p className="truncate text-sm font-semibold">
                    {profile.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {config.workspaceLabel}
                  </p>
                </div>
                <DropdownMenu.Separator className="my-1 h-px bg-border" />
                <DropdownMenu.Item
                  onSelect={() => router.push(config.profileHref)}
                  className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm outline-none hover:bg-accent focus:bg-accent"
                >
                  <UserRound className="size-4" aria-hidden="true" />
                  Profile
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={() => router.push(config.settingsHref)}
                  className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm outline-none hover:bg-accent focus:bg-accent"
                >
                  <Settings className="size-4" aria-hidden="true" />
                  Settings
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-border" />
                <DropdownMenu.Item
                  onSelect={() => router.push('/logout')}
                  className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm text-destructive outline-none hover:bg-destructive/10 focus:bg-destructive/10"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign out
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </ScrollHeader>
  )
}
