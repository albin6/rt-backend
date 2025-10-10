import { UserEntity } from "../entities/user.entity";
import { UseCaseResponse } from "./usecase.response";

export type CreateUserUseCaseResponse = UseCaseResponse<UserEntity>;
