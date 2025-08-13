import { env } from '@/env'
import { RedisCacheRepository } from '@/infra/cache/redis-cache-repository'
import { AxiosHttpClient } from '@/infra/services/axios-http-client'
import { GetServiceByAccountIdUseCase } from '@/usecases/client-services/get-services-by-account-id.usecase'
import { GetServiceByAccountNameUseCase } from '@/usecases/client-services/get-services-by-account-name.usecase'

export const MakeClientServicesUseCaseFactory = () => {
  const endpoint =
    env.ENVIRONMENT === 'production'
      ? `http://${env.ACCOUNT_DEFAULT_SERVICE}:${env.ACCOUNT_DEFAULT_PORT}`
      : `http://account-service:${env.ACCOUNT_DEFAULT_PORT}`
  const httpClient = new AxiosHttpClient(endpoint)
  const cacheRepository = new RedisCacheRepository()
  return {
    getServicesByAccountId: () => new GetServiceByAccountIdUseCase(httpClient),
    getServicesByAccountName: () =>
      new GetServiceByAccountNameUseCase(httpClient, cacheRepository),
  }
}
