import { UserEntity } from "../../entities/user.entity";

export interface IUserRepository {
  findByEmail(email: string): Promise<UserEntity | null>;
  create(userData: UserEntity): Promise<UserEntity>;
}
