/* eslint-disable @typescript-eslint/no-explicit-any */
import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import {
  accountServicesNoAuth,
  accountServicesRoutes,
} from '../config/account-service.routes'
import { env } from '@/env'
import axios from 'axios'

const serviceName = 'account_service'
const servicePort = 10000

export default (app: FastifyInstance) => {
  accountServicesRoutes.forEach(({ method, path, target }) => {
    app[method](
      path,
      async (
        request: FastifyRequest<{
          Params: { [key: string]: string }
          Body: { [key: string]: any }
        }>,
        reply: FastifyReply,
      ) => {
        try {
          let url = target

          Object.keys(request.params).forEach((param) => {
            url = url.replace(`:${param}`, (request.params as any)[param])
          })

          const services = request.services
          if (!services) {
            env.DEBUG_MODE &&
              console.log(serviceName, 'Serviços não disponíveis')
            return reply
              .status(500)
              .send({ message: 'Serviços não disponíveis' })
          }

          const endpoint =
            env.ENVIRONMENT === 'production'
              ? services[serviceName] + url
              : `http://account-service:${servicePort}${url}`

          env.DEBUG_MODE &&
            console.log(serviceName, 'Route', serviceName, endpoint)

          const headers = {
            Authorization: request.headers.authorization,
            host: undefined,
            // ...request.headers, // Inclui Authorization e outros cabeçalhos
          }

          const response = await axios({
            method, // GET, POST, PUT, DELETE, etc.
            url: endpoint,
            data: request.body, // Corpo da requisição original
            headers,
          })

          reply.status(response.status).send(response.data)
        } catch (error: any) {
          console.error(
            `Error in API Gateway Service: ${serviceName}`,
            target,
            'req:',
            request.params,
          )
          if (error.response) {
            console.error('Error', error.response.data.message)
            reply.status(400).send({ message: error.response.data.message })
          } else {
            reply.status(error.response?.status || 500).send({
              message: error.message,
              ...(error.response ? { data: error.response.data } : {}),
            })
          }
        }
      },
    )
  })
}

export const accountRoutesUnprotecteds = (app: FastifyInstance) => {
  accountServicesNoAuth.forEach(({ method, path, target }) => {
    app[method](
      path,
      async (
        request: FastifyRequest<{
          Params: { [key: string]: string }
          Body: { [key: string]: any }
        }>,
        reply: FastifyReply,
      ) => {
        try {
          let url = target
          // console.log('target', target)
          Object.keys(request.params).forEach((param) => {
            url = url.replace(`:${param}`, (request.params as any)[param])
          })

          // const account = Number(request.headers.authorization || 0)

          let endpoint = `http://account-service:${servicePort}${url}`

          if (env.ENVIRONMENT === 'production') {
            // Get Services
            // const getServicesUseCase = MakeGetServicesAccountId()
            // const services = await getServicesUseCase.execute(account)

            endpoint = `http://${env.ACCOUNT_DEFAULT_SERVICE}:${servicePort}${url}`
          }

          env.DEBUG_MODE &&
            console.log(serviceName, 'Route', serviceName, endpoint)

          const headers = {
            Authorization: request.headers.authorization,
            host: undefined,
            // ...request.headers, // Inclui Authorization e outros cabeçalhos
          }

          const response = await axios({
            method, // GET, POST, PUT, DELETE, etc.
            url: endpoint,
            data: request.body, // Corpo da requisição original
            headers,
          })

          reply.status(response.status).send(response.data)
        } catch (error: any) {
          console.error(
            `Error in API Gateway Service: ${serviceName}`,
            target,
            'req:',
            request.params,
          )
          if (error.response) {
            console.error('Error', error.response.data.message)
            reply.status(400).send({ message: error.response.data.message })
          } else {
            reply.status(error.response?.status || 500).send({
              message: error.message,
              ...(error.response ? { data: error.response.data } : {}),
            })
          }
        }
      },
    )
  })
}
