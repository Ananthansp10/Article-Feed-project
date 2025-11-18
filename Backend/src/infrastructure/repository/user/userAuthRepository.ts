import { Types } from "mongoose";
import { UserEntity } from "../../../domain/entity/user/userEntity";
import { IUserAuthRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserAuthRepository";
import { IUserFactory } from "../../factoryFunctions/factoryInterface/user/IUserFactory";
import { userModel } from "../../models/userModel";

export class UserAuthRepository implements IUserAuthRepository {
  constructor(private _userFactory: IUserFactory) {}

  async create(userData: UserEntity): Promise<void> {
    await userModel.create(userData);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const result = await userModel.findOne({ email: email });
    return result ? this._userFactory.toDomain(result) : null;
  }

  async findUser(email: string, number: string): Promise<UserEntity | null> {
    const result = await userModel.findOne({
      $or: [{ email: email }, { phoneNumber: number }],
    });
    return result ? this._userFactory.toDomain(result) : null;
  }

  async findById(userId: Types.ObjectId): Promise<UserEntity | null> {
    const result = await userModel.findById(userId);
    return result ? this._userFactory.toDomain(result) : null;
  }

  async updatePassword(
    userId: Types.ObjectId,
    newPassword: string,
  ): Promise<void> {
    await userModel.findByIdAndUpdate(userId, {
      $set: { password: newPassword },
    });
  }
}
