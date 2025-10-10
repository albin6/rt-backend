import { container } from "tsyringe";
import { IUserRepository } from "../core/interfaces/repository-interfaces/user.repository.interface";
import { UserRepository } from "../infrastructure/repositories/user.repository";

export function registerRepositories() {
  container.register<IUserRepository>("IUserRepository", {
    useClass: UserRepository,
  });
}
