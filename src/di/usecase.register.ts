import { container } from "tsyringe";
import { ICreateUserUseCase } from "../core/interfaces/usecase-interfaces/create-user.usecase.interface";
import { ILoginUserUseCase } from "../core/interfaces/usecase-interfaces/login-user.usecase.interface";
import { CreateUserUseCase } from "../core/use-cases/create-user.usecase";
import { LoginUserUseCase } from "../core/use-cases/login-user.usecase";

export function registerUseCases() {
  container.register<ICreateUserUseCase>("ICreateUserUseCase", {
    useClass: CreateUserUseCase,
  });

  container.register<ILoginUserUseCase>("ILoginUserUseCase", {
    useClass: LoginUserUseCase,
  });
}
