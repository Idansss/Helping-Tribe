'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowDown, ArrowRight, CornerDownLeft, Search, X } from 'lucide-react'
import { searchPortalPages } from '@/lib/portal/search'
import { PORTAL_CONFIG, type PortalRole } from './portal-config'

export function PortalSearch({ role }: { role: PortalRole }) {
  const config = PORTAL_CONFIG[role]
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const targets = useMemo(
    () =>
      config.navigation.flatMap((group) =>
        group.items.map((item) => ({ ...item, group: group.label })),
      ),
    [config.navigation],
  )
  const results = useMemo(
    () => searchPortalPages(targets, query),
    [targets, query],
  )
  useEffect(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
  }, [pathname])
  useEffect(() => {
    setActive(0)
  }, [query])
  useEffect(() => {
    if (open)
      document
        .getElementById(`${listId}-${active}`)
        ?.scrollIntoView({ block: 'nearest' })
  }, [active, listId, open])
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !(event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  function go(href: string) {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (!value) {
          setQuery('')
          setActive(0)
        }
      }}
    >
      <Dialog.Trigger asChild>
        <button
          ref={triggerRef}
          type="button"
          className="portal-search-launcher"
          aria-label="Search portal"
          aria-keyshortcuts="Control+K Meta+K"
        >
          <Search size={18} aria-hidden="true" />
          <span>Search your workspace…</span>
          <kbd>Ctrl K</kbd>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="portal-search-overlay" />
        <Dialog.Content
          className="portal-floating portal-command"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            triggerRef.current?.focus()
          }}
        >
          <Dialog.Title className="sr-only">
            Search {config.workspaceLabel}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Find pages and workspaces. Use the up and down arrow keys to choose
            a result and Enter to open it.
          </Dialog.Description>
          <div className="portal-command-input">
            <Search size={21} aria-hidden="true" />
            <input
              type="search"
              role="combobox"
              aria-label="Search portal pages"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={
                results[active] ? `${listId}-${active}` : undefined
              }
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              placeholder="Where would you like to go?"
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault()
                  setActive((value) =>
                    results.length
                      ? (value +
                          (event.key === 'ArrowDown' ? 1 : -1) +
                          results.length) %
                        results.length
                      : 0,
                  )
                }
                if (event.key === 'Enter' && results[active]) {
                  event.preventDefault()
                  go(results[active].href)
                }
              }}
            />
            <Dialog.Close aria-label="Close search">
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="portal-command-caption">
            <span>{query ? 'Search results' : 'Explore your workspace'}</span>
            <span>
              {results.length} {results.length === 1 ? 'page' : 'pages'}
            </span>
          </div>
          <div
            id={listId}
            role="listbox"
            aria-label="Portal pages"
            className="portal-command-results portal-scrollbar"
          >
            {results.length ? (
              results.map((item, index) => (
                <button
                  key={item.href}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={active === index}
                  type="button"
                  onPointerMove={(event) => {
                    if (event.movementX || event.movementY) setActive(index)
                  }}
                  onClick={() => go(item.href)}
                  className={`portal-command-result ${active === index ? 'is-active' : ''}`}
                >
                  <span className="portal-command-result-icon">
                    <item.icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>
                  <span className="portal-command-group">{item.group}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))
            ) : (
              <div className="portal-command-empty">
                <Search size={26} aria-hidden="true" />
                <h2>No pages found.</h2>
                <p>
                  Try “course”, “journal”, “messages”, or another part of your
                  workspace.
                </p>
                <button type="button" onClick={() => setQuery('')}>
                  Clear search
                </button>
              </div>
            )}
          </div>
          <div className="portal-command-footer">
            <span>
              <ArrowDown size={12} aria-hidden="true" />
              Navigate
            </span>
            <span>
              <CornerDownLeft size={12} aria-hidden="true" />
              Open
            </span>
            <span>
              <kbd>esc</kbd>Close
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
