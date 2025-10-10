import { CreateUserDTO } from "../../dtos/create-user.dto";
import { CreateUserUseCaseResponse } from "../../reponses/create-user.usecase.response";

export interface ICreateUserUseCase {
  execute(data: CreateUserDTO): Promise<CreateUserUseCaseResponse>;
}
