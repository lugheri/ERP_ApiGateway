/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { env } from '@/env'
import { MakeAuthenticateUseCaseFactory } from '@/factories/authenticate-usecase.factory'
import { MakeClientServicesUseCaseFactory } from '@/factories/client-services-usecase.factory'
import { ResourceNotFoundError } from '@/shared/errors/resource-not-found-error'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

import jwt from 'jsonwebtoken'

export const login = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const params = z.object({
      username: z.string(),
      password: z.string().min(6),
    })
    const { username, password } = params.parse(request.body)
    const [_user, tenant] = username.split('@')
    const { getServicesByAccountName } = MakeClientServicesUseCaseFactory()
    const getServicesByAccountNameUseCase = getServicesByAccountName()
    const { client_services } = await getServicesByAccountNameUseCase.execute({
      account_name: tenant,
    })
    console.log('tenant', tenant)
    console.log('client_services', client_services)
    if (!client_services) {
      reply.status(409).send({ message: 'Credenciais Inválidas.' })
      return
    }

    // Access Control URL
    const accessControlUrl =
      env.ENVIRONMENT === 'production'
        ? client_services.access_control_service
        : 'http://access-control-service:10009'

    const { authenticate } = MakeAuthenticateUseCaseFactory(
      accessControlUrl || '',
    )
    const loginUseCase = authenticate()
    const { userData } = await loginUseCase.execute({ username, password })
    const token = jwt.sign(
      {
        sign: {
          sub: userData.id,
          data_account: {
            id: userData.account_id,
            account: tenant,
          },
          client_services,
        },
      },
      process.env.APP_SECRET as string,
      { expiresIn: '12h' },
    )

    reply.send({ token, userData })
  } catch (error: any) {
    if (error instanceof ResourceNotFoundError) {
      return reply.status(400).send({ message: error.message })
    }
    if (error.response) {
      // console.log(error.response.data)
      reply.status(400).send({ message: error.response.data.message })
    } else {
      // console.error(error) // Para erros de rede ou sem resposta
      reply.status(500).send({ message: 'Erro interno do servidor' })
    }
  }
}
