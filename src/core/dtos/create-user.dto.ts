import { UserRole } from "../entities/user.entity";

export interface CreateUserDTO {
  name: string;
  email: string;
  role: UserRole;
  password: string;
}
