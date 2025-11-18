import { IUserRegisterRequestDto } from "../../../domain/dtos/user/userRegisterDto";

export interface IUserRegisterUseCase {
  execute(userData: IUserRegisterRequestDto): Promise<void>;
}
