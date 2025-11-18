import { IUserProfileRequestDto } from "../../../domain/dtos/user/userProfileDto";

export interface IUpdateProfileUseCase {
  execute(
    userId: string,
    userProfileData: IUserProfileRequestDto,
  ): Promise<void>;
}
