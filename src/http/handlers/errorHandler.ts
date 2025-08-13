import { env } from '@/env'
import { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { ZodError } from 'zod'

export function errorHandler(
  error: FastifyError,
  _: FastifyRequest,
  reply: FastifyReply,
) {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: 'Validation error.',
      issues: error.format(),
    })
  }

  if (env.ENVIRONMENT !== 'production') {
    console.error(error)
  } else {
    // externalLogger.captureException(error) // Ex: Sentry
  }

  return reply.status(500).send({ message: 'Internal server error.' })
}
