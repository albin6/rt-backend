import { LoginUserDTO } from "../../dtos/login-user.dto";
import { LoginUserUseCaseResponse } from "../../reponses/login-user.usecase.response";

export interface ILoginUserUseCase {
  execute(data: LoginUserDTO): Promise<LoginUserUseCaseResponse>;
}
