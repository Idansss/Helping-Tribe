import { z } from 'zod'

export const groupSchema = z.object({
  name: z.string().trim().min(1, 'Enter a group name.').max(120),
  description: z.string().trim().max(1000),
  module_id: z.string().uuid().nullable(),
  max_members: z.coerce
    .number()
    .int()
    .min(1, 'Capacity must be at least one.')
    .max(500),
})

export interface CircleGroup {
  id: string
  name: string
  description: string | null
  module_id: string | null
  max_members: number
  is_active: boolean
  created_by: string | null
  peer_circle_members: { count: number }[]
}
export interface GroupModule {
  id: string
  title: string
  week_number: number
}
