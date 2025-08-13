import fastify from 'fastify'
import fastifyJwt from '@fastify/jwt'
import cors from '@fastify/cors'
import { env } from './env'
import { errorHandler } from './http/handlers/errorHandler'
import { servicesRoutes } from './http/routes/routes'

export const app = fastify({
  bodyLimit: 104857600,
  connectionTimeout: 600_000,
  requestTimeout: 600_000,
  keepAliveTimeout: 600_000,
})

// Plugins
app.register(cors, {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
})

// socketServer(app)

app.register(fastifyJwt, { secret: env.APP_SECRET })
// Rotas

app.register(servicesRoutes)

// Error handler
app.setErrorHandler(errorHandler)
