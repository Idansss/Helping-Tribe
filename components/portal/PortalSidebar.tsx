'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  CalendarDays,
  FolderOpen,
  Home,
  Layers3,
  PanelLeftClose,
  Settings,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import {
  isPortalItemActive,
  PORTAL_CONFIG,
  type PortalRole,
} from './portal-config'

type PortalSidebarProps = {
  role: PortalRole
  collapsed: boolean
  onCollapsedChange: (collapsed: boolean) => void
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
}

const groupIcons: Record<string, LucideIcon> = {
  Learn: BookOpen,
  Learning: BookOpen,
  Community: Users,
  Library: FolderOpen,
  Planning: CalendarDays,
  Operations: Layers3,
  Overview: Layers3,
  System: Settings,
  Account: Settings,
}

export function PortalSidebar({
  role,
  collapsed,
  onCollapsedChange,
  mobileOpen,
  onMobileOpenChange,
}: PortalSidebarProps) {
  const pathname = usePathname()
  const reduced = useReducedMotion()
  const config = PORTAL_CONFIG[role]
  const groups = config.navigation
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.href !== config.homeHref && item.href !== config.settingsHref
      ),
    }))
    .filter((group) => group.items.length)
  const routeGroup = groups.find((group) =>
    group.items.some((item) => isPortalItemActive(pathname, item.href))
  )?.label
  const [selectedGroup, setSelectedGroup] = useState(
    routeGroup ?? groups[0]?.label
  )
  useEffect(() => {
    if (routeGroup) setSelectedGroup(routeGroup)
  }, [routeGroup])
  const currentGroup =
    groups.find((group) => group.label === selectedGroup) ?? groups[0]

  function renderLinks(
    items: (typeof config.navigation)[number]['items'],
    close?: () => void
  ) {
    return (
      <ul className="portal-context-links">
        {items.map((item) => {
          const Icon = item.icon
          const active = isPortalItemActive(pathname, item.href)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                aria-current={active ? 'page' : undefined}
                className={cn('portal-context-link', active && 'is-active')}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
                {active && (
                  <span className="portal-context-dot" aria-hidden="true" />
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <>
      <aside
        className="portal-sidebar hidden lg:flex"
        aria-label={config.ariaLabel}
      >
        <div className="portal-rail">
          <Link
            href={config.homeHref}
            className="portal-logo"
            aria-label={`Helping Tribe · ${config.workspaceLabel}`}
          >
            <Image src="/logo.png" alt="" width={42} height={42} priority />
          </Link>
          <nav
            className="portal-rail-nav portal-scrollbar"
            aria-label="Workspace areas"
          >
            <Link
              href={config.homeHref}
              onClick={() => onCollapsedChange(true)}
              className={cn(
                'portal-rail-item',
                pathname === config.homeHref && collapsed && 'is-active'
              )}
              aria-current={pathname === config.homeHref ? 'page' : undefined}
            >
              <Home size={21} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <div className="portal-rail-divider" />
            {groups.map((group) => {
              const Icon = groupIcons[group.label] ?? Layers3
              const active = !collapsed
                ? currentGroup?.label === group.label
                : routeGroup === group.label
              return (
                <button
                  key={group.label}
                  type="button"
                  className={cn('portal-rail-item', active && 'is-active')}
                  aria-label={`Open ${group.label.toLowerCase()} navigation`}
                  aria-expanded={
                    !collapsed && currentGroup?.label === group.label
                  }
                  aria-controls="portal-context"
                  onClick={() => {
                    setSelectedGroup(group.label)
                    onCollapsedChange(
                      !collapsed && selectedGroup === group.label
                    )
                  }}
                >
                  {active && (
                    <motion.span
                      className="portal-rail-active"
                      layoutId={`rail-active-${role}`}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 38 }
                      }
                    />
                  )}
                  <Icon size={21} aria-hidden="true" />
                  <span>{group.label}</span>
                </button>
              )
            })}
          </nav>
          <div className="portal-rail-bottom">
            <Link
              href={config.settingsHref}
              className={cn(
                'portal-rail-item',
                isPortalItemActive(pathname, config.settingsHref) && 'is-active'
              )}
              aria-current={
                isPortalItemActive(pathname, config.settingsHref)
                  ? 'page'
                  : undefined
              }
            >
              <Settings size={21} aria-hidden="true" />
              <span>Settings</span>
            </Link>
            <span className="portal-rail-monogram" title="Helping Tribe">
              ht<span>.</span>
            </span>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {!collapsed && currentGroup && (
            <motion.div
              className="portal-context-viewport"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ width: { duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: reduced ? 0 : 0.16 } }}
            >
              <div id="portal-context" className="portal-context">
              <div className="portal-context-brand">
                <div>
                  <strong>Helping Tribe</strong>
                  <span>{config.workspaceLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onCollapsedChange(true)}
                  aria-label="Collapse navigation"
                >
                  <PanelLeftClose size={18} aria-hidden="true" />
                </button>
              </div>
              <nav
                className="portal-context-nav portal-scrollbar"
                aria-label={`${currentGroup.label} destinations`}
              >
                <p className="portal-eyebrow">{currentGroup.label}</p>
                {renderLinks(currentGroup.items)}
              </nav>
              <div className="portal-context-note">
                <span className="portal-status-dot" />
                <p>
                  A space to learn.
                  <br />A community to grow.
                </p>
              </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
      <Dialog.Root open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="portal-mobile-overlay fixed inset-0 z-50 lg:hidden" />
          <Dialog.Content
            className="portal-mobile-drawer fixed inset-y-0 left-0 z-[60] flex w-[min(21rem,90vw)] flex-col lg:hidden"
            aria-describedby={undefined}
          >
            <div className="portal-mobile-brand">
              <Image src="/logo.png" alt="" width={42} height={42} />
              <div>
                <Dialog.Title>Helping Tribe</Dialog.Title>
                <p>{config.workspaceLabel}</p>
              </div>
              <Dialog.Close aria-label="Close navigation">
                <X size={20} aria-hidden="true" />
              </Dialog.Close>
            </div>
            <nav
              className="portal-scrollbar min-h-0 flex-1 overflow-y-auto p-4"
              aria-label={config.ariaLabel}
            >
              {config.navigation.map((group) => (
                <section className="portal-mobile-group" key={group.label}>
                  <h2 className="portal-eyebrow">{group.label}</h2>
                  {renderLinks(group.items, () => onMobileOpenChange(false))}
                </section>
              ))}
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
