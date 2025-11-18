import mongoose from "mongoose";
import { IUserProfileResponseDto } from "../../../domain/dtos/user/userProfileDto";
import { IUserRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserRepository";
import { IGetProfileUseCase } from "../usecaseInterface/IGetProfileUseCase";
import { ProfileMapper } from "../mapper/profileMapper";

export class GetProfileUseCase implements IGetProfileUseCase {
  constructor(private _userRepo: IUserRepository) {}

  async execute(userId: string): Promise<IUserProfileResponseDto | null> {
    const userProfile = await this._userRepo.getProfile(
      new mongoose.Types.ObjectId(userId),
    );
    return userProfile ? ProfileMapper.toResponse(userProfile) : null;
  }
}
