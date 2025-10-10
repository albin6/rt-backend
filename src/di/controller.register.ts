import { container } from "tsyringe";
import { CreateUserController } from "../presentation/controllers/create-user.controller";
import { LoginUserController } from "../presentation/controllers/login-user.controller";

export function registerControllers() {
  container.register<CreateUserController>(CreateUserController, {
    useClass: CreateUserController,
  });

  container.register<LoginUserController>(LoginUserController, {
    useClass: LoginUserController,
  });
}
