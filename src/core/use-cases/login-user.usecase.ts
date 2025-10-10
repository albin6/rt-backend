import { inject, injectable } from "tsyringe";
import { comparePasswords } from "../../utils/password.util";
import { LoginUserDTO } from "../dtos/login-user.dto";
import { IUserRepository } from "../interfaces/repository-interfaces/user.repository.interface";
import { ILoginUserUseCase } from "../interfaces/usecase-interfaces/login-user.usecase.interface";
import { LoginUserUseCaseResponse } from "../reponses/login-user.usecase.response";
import { IJwtService } from "../interfaces/service-interfaces/jwt.service.interface";

@injectable()
export class LoginUserUseCase implements ILoginUserUseCase {
  constructor(
    @inject("IUserRepository") private _userRepository: IUserRepository,
    @inject("IJwtService") private _jwtService: IJwtService
  ) {}

  async execute(data: LoginUserDTO): Promise<LoginUserUseCaseResponse> {
    const user = await this._userRepository.findByEmail(data.email);
    if (!user) {
      return { success: false, message: "User not found" };
    }

    const isPasswordValid = await comparePasswords(
      data.password,
      user.getPasswordHash()
    );
    if (!isPasswordValid) {
      return { success: false, message: "Invalid password" };
    }

    const token = this._jwtService.generateToken({
      id: user.getId(),
      role: user.getRole(),
    });

    return { success: true, message: "Login successful", data: token };
  }
}
