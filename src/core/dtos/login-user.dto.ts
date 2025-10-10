import { UserRole } from "../entities/user.entity";

export interface LoginUserDTO {
  email: string;
  password: string;
  role: UserRole;
}
