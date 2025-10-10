import { inject, injectable } from "tsyringe";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";
import { hashPassword } from "../../utils/password.util";
import { CreateUserDTO } from "../dtos/create-user.dto";
import { IUserRepository } from "../interfaces/repository-interfaces/user.repository.interface";
import { ICreateUserUseCase } from "../interfaces/usecase-interfaces/create-user.usecase.interface";
import { CreateUserUseCaseResponse } from "../reponses/create-user.usecase.response";

@injectable()
export class CreateUserUseCase implements ICreateUserUseCase {
  constructor(
    @inject("IUserRepository") private _userRepository: IUserRepository
  ) {}

  async execute(data: CreateUserDTO): Promise<CreateUserUseCaseResponse> {
    const existing = await this._userRepository.findByEmail(data.email);
    if (existing) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = await hashPassword(data.password);

    const entity = UserMapper.fromCreateDTO(data, hashedPassword);
    const user = await this._userRepository.create(entity);
    return { success: true, message: "User created successfully", data: user };
  }
}
