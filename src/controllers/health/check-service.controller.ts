import { FastifyReply, FastifyRequest } from 'fastify'

export const checkLive = async (
  _request: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    reply.status(200).send({
      status: 'online',
      service: 'Api-Gateway',
      version: '1.0.0',
      success: true,
    })
  } catch (err) {
    console.error(err)
    throw err
  }
}
