import mongoose from "mongoose";
import { IUserProfileRequestDto } from "../../../domain/dtos/user/userProfileDto";
import { UserRepository } from "../../../infrastructure/repository/user/userRepository";
import { IUpdateProfileUseCase } from "../usecaseInterface/IUpdateProfileUseCase";

export class UpdateProfileUseCase implements IUpdateProfileUseCase {
  constructor(private _userRepo: UserRepository) {}

  async execute(
    userId: string,
    userProfileData: IUserProfileRequestDto,
  ): Promise<void> {
    try {
      await this._userRepo.updateProfile(
        new mongoose.Types.ObjectId(userId),
        userProfileData,
      );
    } catch (error) {
      throw error;
    }
  }
}
