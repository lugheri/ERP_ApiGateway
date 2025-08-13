import { ICacheRepository } from '@/infra/interface/icache.repository'
import { IHttpClientService } from '@/infra/interface/ihttp-client-service'
import { AccountType } from '@/shared/@dtos/AccountDTO'
import { ClientServicesType } from '@/shared/@dtos/ClientServicesDTO'

interface Request {
  account_name: string
}

interface Response {
  client_services: ClientServicesType | null
}

export class GetServiceByAccountNameUseCase {
  constructor(
    private httpClient: IHttpClientService,
    private cacheRepository: ICacheRepository,
  ) {}

  async execute({ account_name }: Request): Promise<Response> {
    const cacheKey = `client_service_account:${account_name}`
    const cacheHit = await this.cacheRepository.get(cacheKey)
    if (cacheHit) {
      return JSON.parse(cacheHit)
    }

    const accountData = await this.httpClient.get<AccountType | null>(
      `findAccountByName/${account_name}`,
    )

    if (!accountData) {
      return { client_services: null }
    }
    const account_id = accountData.id
    const client_services = await this.httpClient.get<ClientServicesType>(
      `findByAccountClientService/${account_id}`,
    )
    if (!client_services) {
      return { client_services: null }
    }
    await this.cacheRepository.set(
      cacheKey,
      JSON.stringify(client_services),
      300,
    )
    return { client_services }
  }
}
