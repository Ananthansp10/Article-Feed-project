import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import {
  IUserSigninRequestDto,
  IUserSigninResponseDto,
} from "../../../domain/dtos/user/userSigninDto";
import { ITokenGeneration } from "../../../infrastructure/services/serviceInterface/ITokenGeneration";
import { IUserAuthRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserAuthRepository";
import { UserMapper } from "../mapper/userMapper";
import { IUserSigninUseCase } from "../usecaseInterface/IUserSigninUseCase";
import bcrypt from "bcrypt";

export class UserSigninUseCase implements IUserSigninUseCase {
  constructor(
    private _userAuthRepo: IUserAuthRepository,
    private _tokenGenerate: ITokenGeneration,
  ) {}

  async execute(
    signinData: IUserSigninRequestDto,
  ): Promise<IUserSigninResponseDto> {
    try {
      let userExist = await this._userAuthRepo.findByEmail(signinData.email);
      if (!userExist) {
        throw new CustomError(
          ErrorMessage.USER_NOT_FOUND,
          StatusCode.NOT_FOUND,
        );
      } else {
        let isPasswordMatch = await bcrypt.compare(
          signinData.password,
          userExist.password,
        );
        if (!isPasswordMatch) {
          throw new CustomError(
            ErrorMessage.PASSORD_WRONG,
            StatusCode.UNAUTHORIZED,
          );
        } else {
          const accessToken = this._tokenGenerate.generateAccessToken(
            userExist.userId ?? "",
          );
          const refreshToken = this._tokenGenerate.generateRefreshToken(
            userExist.userId ?? "",
          );
          return UserMapper.toResponse(userExist, accessToken, refreshToken);
        }
      }
    } catch (error) {
      throw error;
    }
  }
}
