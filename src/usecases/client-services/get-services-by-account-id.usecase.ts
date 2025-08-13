import { IHttpClientService } from '@/infra/interface/ihttp-client-service'
import { ClientServicesType } from '@/shared/@dtos/ClientServicesDTO'

interface Request {
  account_id: number
}
interface Response {
  services: ClientServicesType | null
}

export class GetServiceByAccountIdUseCase {
  constructor(private httpClient: IHttpClientService) {}
  async execute({ account_id }: Request): Promise<Response> {
    const services = await this.httpClient.get<ClientServicesType>(
      `findByAccountClientService/${account_id}`,
    )
    if (!services) {
      return { services: null }
    }
    return { services }
  }
}
