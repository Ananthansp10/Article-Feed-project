import {
  IUserSigninRequestDto,
  IUserSigninResponseDto,
} from "../../../domain/dtos/user/userSigninDto";

export interface IUserSigninUseCase {
  execute(signinData: IUserSigninRequestDto): Promise<IUserSigninResponseDto>;
}
