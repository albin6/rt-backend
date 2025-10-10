import { container } from "tsyringe";
import { CreateUserController } from "../presentation/controllers/create-user.controller";
import { LoginUserController } from "../presentation/controllers/login-user.controller";

export const injectedCreateUserController =
  container.resolve(CreateUserController);

export const injectedLoginUserController =
  container.resolve(LoginUserController);
