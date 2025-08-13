import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  SERVICE_PORT: z.coerce.number().default(3000),
  ENVIRONMENT: z
    .enum(['development', 'test', 'production'])
    .default('production'),
  REDIS_HOST: z.string(),
  REDIS_PORT: z.coerce.number(),
  REDIS_PASS: z.string(),
  APP_SECRET: z.string().default('dialer_jwt_flux'),
  ACCOUNT_DEFAULT_SERVICE: z.coerce.string(),
  ACCOUNT_DEFAULT_PORT: z.coerce.number().default(10001),
  AGENT_CONTROL_SERVICE: z.coerce.string(),
  DEBUG_MODE: z.coerce.boolean().default(false),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('Invalid environment variables!', _env.error.format())
  throw new Error('Invalid environment variables')
}

export const env = _env.data
