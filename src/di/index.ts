import { registerRepositories } from "./repository.register";
import { registerUseCases } from "./usecase.register";
import { registerControllers } from "./controller.register";
import { registerServices } from "./services.register";

export function registerDependencies() {
  registerRepositories();
  registerServices();
  registerUseCases();
  registerControllers();
}
