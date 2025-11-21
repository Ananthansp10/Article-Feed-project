import { IUserSigninResponseDto } from "../../../domain/dtos/user/userSigninDto";
import { UserEntity } from "../../../domain/entity/user/userEntity";

export class UserMapper {
  static toResponse(
    userData: UserEntity,
    accessToken: string,
    refreshToken: string,
  ): IUserSigninResponseDto {
    return {
      userData: {
        userId: userData.userId ?? "",
        userName: userData.userName,
        email: userData.email,
        preference: userData.preference
      },
      accessToken: accessToken,
      refreshToken: refreshToken,
    };
  }
}
