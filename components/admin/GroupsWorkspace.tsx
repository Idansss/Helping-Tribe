'use client'

import { useCallback, useEffect, useState } from 'react'
import { Loader2, Plus, RefreshCw, Users2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { EmptyState } from '@/components/admin/EmptyState'
import { PageIntro } from '@/components/ui/page-intro'
import {
  groupSchema,
  type CircleGroup,
  type GroupModule,
} from '@/lib/admin-groups'

export function AdminGroupsWorkspace({
  client,
}: {
  client?: ReturnType<typeof createClient>
}) {
  const [supabase] = useState(() => client ?? createClient())
  const [groups, setGroups] = useState<CircleGroup[]>([])
  const [modules, setModules] = useState<GroupModule[]>([])
  const [userId, setUserId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [editing, setEditing] = useState<CircleGroup | 'new' | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [moduleId, setModuleId] = useState('general')
  const [capacity, setCapacity] = useState('6')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()
      if (authError || !user)
        throw new Error('Your session has expired. Please sign in again.')
      setUserId(user.id)
      const [circles, programme] = await Promise.all([
        supabase
          .from('peer_circles')
          .select(
            'id, name, description, module_id, max_members, is_active, created_by, peer_circle_members(count)',
          )
          .order('created_at', { ascending: false }),
        supabase
          .from('modules')
          .select('id, title, week_number')
          .order('week_number'),
      ])
      if (circles.error || programme.error)
        throw new Error('Groups could not be loaded. Please try again.')
      setGroups((circles.data ?? []) as CircleGroup[])
      setModules(programme.data ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Groups could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    void load()
  }, [load])

  function open(group: CircleGroup | 'new') {
    setNotice('')
    setError('')
    setEditing(group)
    setName(group === 'new' ? '' : group.name)
    setDescription(group === 'new' ? '' : (group.description ?? ''))
    setModuleId(group === 'new' ? 'general' : (group.module_id ?? 'general'))
    setCapacity(String(group === 'new' ? 6 : group.max_members))
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    const parsed = groupSchema.safeParse({
      name,
      description,
      module_id: moduleId === 'general' ? null : moduleId,
      max_members: capacity,
    })
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    if (!editing || saving) return
    const memberCount =
      editing === 'new' ? 0 : (editing.peer_circle_members[0]?.count ?? 0)
    if (parsed.data.max_members < memberCount) {
      setError('Capacity cannot be lower than the current member count.')
      return
    }
    setSaving(true)
    setError('')
    try {
      // Use the signed-in client and existing creator policies. Never bypass RLS.
      const result =
        editing === 'new'
          ? await supabase
              .from('peer_circles')
              .insert({ ...parsed.data, created_by: userId, is_active: true })
              .select('id')
              .single()
          : await supabase
              .from('peer_circles')
              .update({ ...parsed.data, updated_at: new Date().toISOString() })
              .eq('id', editing.id)
              .eq('created_by', userId)
              .select('id')
              .single()
      if (result.error)
        throw new Error(
          'The group could not be saved. Check your connection and permissions, then try again.',
        )
      setEditing(null)
      await load()
      setNotice('Group saved.')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The group could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  const visible = groups.filter(
    (group) =>
      (status === 'all' || group.is_active === (status === 'active')) &&
      `${group.name} ${group.description ?? ''}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageIntro
          title="Groups"
          description="Peer learning circles shared with your mentors and learners."
        />
        <Button onClick={() => open('new')} disabled={loading || !userId}>
          <Plus className="mr-2 size-4" />
          Add group
        </Button>
      </div>
      {notice && (
        <p role="status" className="text-sm text-primary">
          {notice}
        </p>
      )}
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 rounded-xl border border-destructive/40 p-4 text-sm text-destructive"
        >
          {error}
          {!editing && (
            <Button variant="outline" onClick={() => void load()}>
              Try again
            </Button>
          )}
        </div>
      )}
      {editing && (
        <Card className="p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold">
            {editing === 'new' ? 'Create a peer circle' : 'Edit peer circle'}
          </h2>
          <form onSubmit={save} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="group-name">Group name</Label>
              <Input
                id="group-name"
                autoFocus
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-description">Description</Label>
              <Textarea
                id="group-description"
                maxLength={1000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={saving}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="group-module">Programme module</Label>
                <Select
                  value={moduleId}
                  onValueChange={setModuleId}
                  disabled={saving}
                >
                  <SelectTrigger id="group-module">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General circle</SelectItem>
                    {modules.map((module) => (
                      <SelectItem key={module.id} value={module.id}>
                        Week {module.week_number}: {module.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="group-capacity">Member capacity</Label>
                <Input
                  id="group-capacity"
                  type="number"
                  min={1}
                  max={500}
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  disabled={saving}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              You can edit circles you created. Circles created by other staff
              are read-only here.
            </p>
            <div className="flex gap-2">
              <Button type="submit" disabled={saving}>
                {saving && <Loader2 className="mr-2 size-4 animate-spin" />}Save
                group
              </Button>
              <Button
                variant="outline"
                type="button"
                disabled={saving}
                onClick={() => {
                  setEditing(null)
                  setError('')
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}
      <Card className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 basis-full space-y-2 sm:flex-1 sm:basis-auto">
            <Label htmlFor="group-search">Search groups</Label>
            <Input
              id="group-search"
              type="search"
              placeholder="Search by name or description"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="w-40 space-y-2">
            <Label htmlFor="group-status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="group-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All groups</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            variant="outline"
            aria-label="Refresh groups"
            disabled={loading}
            onClick={() => void load()}
          >
            <RefreshCw className="size-4" />
          </Button>
        </div>
        {loading ? (
          <p role="status" className="py-8 text-sm text-muted-foreground">
            Loading groups…
          </p>
        ) : !error && !visible.length ? (
          <EmptyState
            title={groups.length ? 'No matching groups' : 'No peer circles yet'}
            description={
              groups.length
                ? 'Try a different search or status.'
                : 'Create your first circle to start bringing learners together.'
            }
            actionLabel={groups.length ? 'Clear filters' : 'Create first group'}
            onActionClick={() =>
              groups.length ? (setQuery(''), setStatus('all')) : open('new')
            }
            icon={<Users2 className="size-5" />}
          />
        ) : (
          <div
            className="overflow-x-auto rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
            role="region"
            aria-label="Peer circles"
            tabIndex={0}
          >
            <table className="w-full min-w-[40rem] text-sm">
              <caption className="sr-only">
                Shared peer circles and actual member counts
              </caption>
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  {['Group', 'Module', 'Members', 'Status', 'Actions'].map(
                    (title) => (
                      <th
                        scope="col"
                        key={title}
                        className="px-3 py-3 font-medium"
                      >
                        {title}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {visible.map((group) => {
                  const module = modules.find(
                    (item) => item.id === group.module_id,
                  )
                  return (
                    <tr
                      key={group.id}
                      className="border-b last:border-0 hover:bg-muted/40"
                    >
                      <th
                        scope="row"
                        className="px-3 py-4 text-left font-medium"
                      >
                        <span className="block">{group.name}</span>
                        {group.description && (
                          <span className="mt-1 block max-w-xs text-xs font-normal text-muted-foreground">
                            {group.description}
                          </span>
                        )}
                      </th>
                      <td className="px-3 py-4">
                        {module
                          ? `Week ${module.week_number}: ${module.title}`
                          : group.module_id
                            ? 'Module unavailable'
                            : 'General circle'}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        {group.peer_circle_members[0]?.count ?? 0} /{' '}
                        {group.max_members}
                      </td>
                      <td className="px-3 py-4">
                        <Badge variant="outline">
                          {group.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-3 py-4">
                        {group.created_by === userId ? (
                          <Button
                            size="sm"
                            variant="outline"
                            aria-label={`Edit ${group.name}`}
                            onClick={() => open(group)}
                          >
                            Edit
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            Managed by creator
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
