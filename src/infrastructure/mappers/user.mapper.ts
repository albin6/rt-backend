import { UserEntity } from "../../core/entities/user.entity";
import { IUserDocument } from "../db/mongoose/models/user.model";
import { CreateUserDTO } from "../../core/dtos/create-user.dto";
import { randomUUID } from "crypto";

export class UserMapper {
  /**
   * DB → Domain
   */
  static toDomain(doc: IUserDocument): UserEntity {
    return new UserEntity({
      id: doc._id.toString(),
      name: doc.name,
      email: doc.email,
      role: doc.role,
      passwordHash: doc.passwordHash,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  /**
   * Domain → DB
   */
  static toPersistence(user: UserEntity): Record<string, any> {
    return {
      _id: user.getId(),
      name: user.getName(),
      email: user.getEmail(),
      role: user.getRole(),
      passwordHash: user.getPasswordHash(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    };
  }

  /**
   * Domain → DTO (API-safe)
   */
  static toDTO(user: UserEntity): Record<string, any> {
    return {
      id: user.getId(),
      name: user.getName(),
      email: user.getEmail(),
      role: user.getRole(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    };
  }

  /**
   * DTO → Domain (used in Create flow)
   */
  static fromCreateDTO(dto: CreateUserDTO, passwordHash: string): UserEntity {
    return new UserEntity({
      id: randomUUID(), // temporary ID, Mongo will override _id
      name: dto.name,
      email: dto.email,
      role: dto.role ?? "set-executive",
      passwordHash,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
}
