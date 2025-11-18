import { IUpdateProfileUseCase } from "../../../application/user/usecaseInterface/IUpdateProfileUseCase";
import { Request, Response } from "express";
import { CustomError } from "../../../common/customError";
import { StatusCode } from "../../../common/statusCode";
import { ErrorMessage } from "../../../common/error";
import { SuccessMessage } from "../../../common/successMessage";
import { IGetProfileUseCase } from "../../../application/user/usecaseInterface/IGetProfileUseCase";
import { IGetArticleFeedUseCase } from "../../../application/user/usecaseInterface/IGetArticleFeedUseCase";

export class UserController {
  constructor(
    private _updateProfileUseCase: IUpdateProfileUseCase,
    private _getProfileUseCase: IGetProfileUseCase,
    private _getArticleFeedUseCase: IGetArticleFeedUseCase,
  ) {}

  async updateProfile(req: Request, res: Response) {
    try {
      await this._updateProfileUseCase.execute(req.params.userId, req.body);
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.UPDATE_PROFILE });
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

  async getProfile(req: Request, res: Response) {
    try {
      const result = await this._getProfileUseCase.execute(req.params.userId);
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({
          success: true,
          message: SuccessMessage.PROFILE_FOUND,
          data: result,
        });
    } catch (error) {
      if (error instanceof CustomError) {
        res
          .status(error.statusCode)
          .json({ success: false, message: error.message });
      } else {
        res
          .status(StatusCode.SUCCESS_CODE)
          .json({
            success: false,
            message: ErrorMessage.INTERNAL_SERVER_ERROR,
          });
      }
    }
  }

  async getArticleFeeds(req: Request, res: Response) {
    try {
      const result = await this._getArticleFeedUseCase.execute(
        req.params.userId,
      );
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({
          success: true,
          message: SuccessMessage.ARTICLE_FOUND,
          data: result,
        });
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
