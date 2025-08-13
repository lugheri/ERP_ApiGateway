import { env } from './env'
import { app } from './app'

app
  .listen({
    host: '0.0.0.0',
    port: env.SERVICE_PORT,
  })
  .then(() => {
    console.info(
      `[api-gateway] 🚀 Running at http://localhost:${env.SERVICE_PORT}`,
    )
  })
