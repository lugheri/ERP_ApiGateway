import { IHttpClientService } from '@/infra/interface/ihttp-client-service'
import { UserType } from '@/shared/@dtos/UserDTO'
import { InvalidCredentialsError } from '@/shared/errors/auth-invalid-credentials-error'

interface Request {
  username: string
  password: string
}

interface Response {
  userData: UserType
}

export class LoginUseCase {
  constructor(private httpClient: IHttpClientService) {}

  async execute({ username, password }: Request): Promise<Response> {
    const userData = await this.httpClient.post<UserType>('login', {
      username,
      password,
    })
    if (!userData) {
      throw new InvalidCredentialsError()
    }
    return { userData }
  }
}
