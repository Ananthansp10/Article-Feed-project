import { IUserProfileResponseDto } from "../../../domain/dtos/user/userProfileDto";

export interface IGetProfileUseCase {
  execute(userId: string): Promise<IUserProfileResponseDto | null>;
}
