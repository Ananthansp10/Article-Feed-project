import { Types } from "mongoose";
import { UserEntity } from "../../../domain/entity/user/userEntity";

export interface IUserAuthRepository {
  create(userData: UserEntity): Promise<void>;
  findByEmail(email: string): Promise<UserEntity | null>;
  findUser(email: string, number: string): Promise<UserEntity | null>;
  findById(userId: Types.ObjectId): Promise<UserEntity | null>;
  updatePassword(userId: Types.ObjectId, newPassword: string): Promise<void>;
}
