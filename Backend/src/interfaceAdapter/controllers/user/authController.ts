import { IUserRegisterUseCase } from "../../../application/auth/usecaseInterface/IUserRegisterUsecase";
import { Request, Response } from "express";
import { CustomError } from "../../../common/customError";
import { StatusCode } from "../../../common/statusCode";
import { SuccessMessage } from "../../../common/successMessage";
import { ErrorMessage } from "../../../common/error";
import { IUserSigninUseCase } from "../../../application/auth/usecaseInterface/IUserSigninUseCase";
import { IChangePasswordUseCase } from "../../../application/auth/usecaseInterface/IChangePasswordUseCase";

export class UserAuthController {
  constructor(
    private _userRegisterUseCase: IUserRegisterUseCase,
    private _userSigninUseCase: IUserSigninUseCase,
    private _changePasswordUseCase: IChangePasswordUseCase,
  ) {}

  async userRegister(req: Request, res: Response) {
    try {
      await this._userRegisterUseCase.execute(req.body);
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.USER_REGISTERED });
    } catch (error) {
      if (error instanceof CustomError) {
        res
          .status(error.statusCode)
          .json({ success: false, message: error.message });
      } else {
        res
          .status(StatusCode.INTERNAL_SERVER)
          .json({
            success: false,
            message: ErrorMessage.INTERNAL_SERVER_ERROR,
          });
      }
    }
  }

  async userLogin(req: Request, res: Response) {
    try {
      const { userData, accessToken, refreshToken } =
        await this._userSigninUseCase.execute(req.body);
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: Number(process.env.MAX_AGE ?? "0"),
      });
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: Number(process.env.MAX_AGE ?? "0"),
      });
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({
          success: true,
          message: SuccessMessage.USER_LOGGED_IN,
          data: userData,
        });
    } catch (error) {
      if (error instanceof CustomError) {
        res
          .status(error.statusCode)
          .json({ success: false, message: error.message });
      } else {
        console.log(error);
        res
          .status(StatusCode.INTERNAL_SERVER)
          .json({
            success: false,
            message: ErrorMessage.INTERNAL_SERVER_ERROR,
          });
      }
    }
  }

  async userLogout(req: Request, res: Response) {
    try {
      res.clearCookie("accessToken", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
      });
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
      });
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.USER_LOGOUT });
    } catch (error) {
      res
        .status(StatusCode.INTERNAL_SERVER)
        .json({ success: false, message: ErrorMessage.INTERNAL_SERVER_ERROR });
    }
  }

  async changePassword(req: Request, res: Response) {
    try {
      await this._changePasswordUseCase.execute(
        req.params.userId,
        req.body.password,
      );
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.PASSWORD_CHANGED });
    } catch (error) {
      if (error instanceof CustomError) {
        res
          .status(error.statusCode)
          .json({ success: false, message: error.message });
      } else {
        res
          .status(StatusCode.INTERNAL_SERVER)
          .json({
            success: false,
            message: ErrorMessage.INTERNAL_SERVER_ERROR,
          });
      }
    }
  }
}
