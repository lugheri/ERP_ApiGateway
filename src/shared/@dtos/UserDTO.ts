import { z } from 'zod'

export const UserDTO = z.object({
  id: z.optional(z.number()),
  account_id: z.number(),
  name: z.string(),
  username: z.string(),
  password: z.optional(z.string()).default(''),
  email: z.optional(z.string()).default(''),
  user_type: z.enum([
    'operational',
    'supervisor',
    'manager',
    'technical',
    'account_manager',
  ]),
  profile_id: z.optional(z.number()).default(0),
  reset: z.optional(z.number()).default(0),
  last_access: z.optional(z.string()),
  logged: z.optional(z.number()).default(0),
  order: z.optional(z.number()).default(0),
  active: z.optional(z.number()).default(1),
})
export type UserType = z.infer<typeof UserDTO>
export const UserPartialDTO = UserDTO.partial()
export type UserPartialType = z.infer<typeof UserPartialDTO>
