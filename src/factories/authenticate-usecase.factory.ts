import { AxiosHttpClient } from '@/infra/services/axios-http-client'
import { LoginUseCase } from '@/usecases/authenticate/login.usecase'

export const MakeAuthenticateUseCaseFactory = (
  accessControlEndpoint: string,
) => {
  const httpClient = new AxiosHttpClient(accessControlEndpoint)

  return {
    authenticate: () => new LoginUseCase(httpClient),
  }
}
