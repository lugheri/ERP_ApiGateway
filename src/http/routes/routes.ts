import { login } from '@/controllers/authenticate/login.controller'
import { checkLive } from '@/controllers/health/check-service.controller'
import { FastifyInstance } from 'fastify'
import authMiddleware from '../middlewares/auth'
import routesAccountService, {
  accountRoutesUnprotecteds,
} from './routesAccountService'
import routesAccessControl, {
  accessControlRoutesUnprotecteds,
} from './routesAccessControl'

export const servicesRoutes = async (app: FastifyInstance) => {
  app.get('/checkLive', checkLive)
  app.post('/login', login)

  // Routes unprotected
  accountRoutesUnprotecteds(app)
  accessControlRoutesUnprotecteds(app)

  // Routes Protecteds
  app.register(async (protectedRoutes) => {
    protectedRoutes.addHook('onRequest', authMiddleware)
    // Account Services
    routesAccountService(protectedRoutes)
    routesAccessControl(protectedRoutes)
  })
}
