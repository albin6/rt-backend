import { injectable } from "tsyringe";
import { UserEntity } from "../../core/entities/user.entity";
import { IUserRepository } from "../../core/interfaces/repository-interfaces/user.repository.interface";
import { UserModel } from "../db/mongoose/models/user.model";
import { UserMapper } from "../mappers/user.mapper";

@injectable()
export class UserRepository implements IUserRepository {
  async create(userData: UserEntity): Promise<UserEntity> {
    const data = UserMapper.toPersistence(userData);
    const record = new UserModel(data);
    const saved = await record.save();

    return UserMapper.toDomain(saved);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const record = await UserModel.findOne({ email }).exec();
    if (!record) {
      return null;
    }
    return UserMapper.toDomain(record);
  }
}
