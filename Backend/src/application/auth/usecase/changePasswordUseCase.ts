import mongoose from "mongoose";
import { IUserAuthRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserAuthRepository";
import { IChangePasswordUseCase } from "../usecaseInterface/IChangePasswordUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import bcrypt from "bcrypt";
import { IPasswordHashing } from "../../../infrastructure/services/serviceInterface/IPasswordHashing";

export class ChangePasswordUseCase implements IChangePasswordUseCase {
  constructor(
    private _userAuthRepo: IUserAuthRepository,
    private _hashPassword: IPasswordHashing,
  ) {}

  async execute(userId: string, password: string): Promise<void> {
    try {
      let user = await this._userAuthRepo.findById(
        new mongoose.Types.ObjectId(userId),
      );
      if (!user) {
        throw new CustomError(
          ErrorMessage.USER_NOT_FOUND,
          StatusCode.NOT_FOUND,
        );
      } else {
        let isCurrentPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isCurrentPasswordMatch) {
          throw new CustomError(
            ErrorMessage.CURRENT_PASSWORD_WRONG,
            StatusCode.UNAUTHORIZED,
          );
        } else {
          let hashedPassword = await this._hashPassword.passwordHash(password);
          await this._userAuthRepo.updatePassword(
            new mongoose.Types.ObjectId(userId),
            hashedPassword,
          );
        }
      }
    } catch (error) {
      throw error;
    }
  }
}
