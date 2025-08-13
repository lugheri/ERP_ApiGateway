import { z } from 'zod'

export const ClientServicesDTO = z.object({
  id: z.number(),
  account_id: z.number(),
  account_service: z.string().optional(), // Port 10000
  core_service: z.string().optional(), // Port 10001
  access_control_service: z.string().optional(), // Port 10009
  metrics_service: z.string().optional(), // Port 10008
  settings_service: z.string().optional(), // Port 10002
  support_service: z.string().optional(), // Port 10003
  finance_service: z.string().optional(), // Port 10004
})
export type ClientServicesType = z.infer<typeof ClientServicesDTO>
export const ClientServicesPartialDTO = ClientServicesDTO.partial()
export type ClientServicesPartialType = z.infer<typeof ClientServicesPartialDTO>
