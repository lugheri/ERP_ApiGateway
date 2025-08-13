import { FastifyReply, FastifyRequest } from 'fastify'
import jwt, {
  JsonWebTokenError,
  JwtPayload,
  NotBeforeError,
  TokenExpiredError,
} from 'jsonwebtoken'

interface DataAccount {
  id: number
  account: string
}

interface ClientServices {
  id: number
  account_id: number
  account_service:string
  core_service:string
  access_control_service: string
  metrics_service: string
  settings_service: string
  support_service: string
  finance_service: string

}

interface DecodedToken extends JwtPayload {
  sign: {
    sub: number
    data_account: DataAccount
    client_services: ClientServices
  }
}

declare module 'fastify' {
  export interface FastifyRequest {
    services?: ClientServices | null
  }
}

const authMiddleware = async (request: FastifyRequest, reply: FastifyReply) => {
  const authHeader = request.headers.authorization
  if (!authHeader) {
    return reply.status(401).send({
      message:
        'Authorization header is missing. Please include an authorization header with a valid token.',
    })
  }

  const token = authHeader
  if (!token) {
    return reply.status(401).send({
      message:
        'Token is missing. Please provide a valid token in the authorization header.',
      errorToken: true,
    })
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.APP_SECRET as string,
    ) as DecodedToken
    const services = decoded.sign.client_services

    // Armazena o token decodificado (incluindo endpoints) na requisição
    request.services = services
  } catch (err) {
    if (err instanceof JsonWebTokenError) {
      return reply.status(401).send({
        message: 'Invalid token. Please provide a valid token.',
        errorToken: true,
      })
    } else if (err instanceof TokenExpiredError) {
      return reply.status(401).send({
        message: 'Token has expired. Please provide a fresh token.',
        errorToken: true,
      })
    } else if (err instanceof NotBeforeError) {
      return reply.status(401).send({
        message:
          'Token is not yet valid. Please provide a token that is currently valid.',
        errorToken: true,
      })
    } else {
      return reply.status(500).send({ message: 'Internal server error.' })
    }
  }
}

export default authMiddleware
