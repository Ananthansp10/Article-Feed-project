import { Request, Response } from "express";
import { IArticleCreateUseCase } from "../../../application/user/usecaseInterface/IArticleCreateUseCase";
import { CustomError } from "../../../common/customError";
import { StatusCode } from "../../../common/statusCode";
import { ErrorMessage } from "../../../common/error";
import { SuccessMessage } from "../../../common/successMessage";
import { IUpdateArticleUseCase } from "../../../application/user/usecaseInterface/IUpdateArticleUseCase";
import { IDeleteArticleUseCase } from "../../../application/user/usecaseInterface/IDeleteArticleUseCase";
import { IGetArticleUseCase } from "../../../application/user/usecaseInterface/IGetArticleUseCase";
import { IAddReactionUseCase } from "../../../application/user/usecaseInterface/IAddReactionUseCase";
import { Reaction } from "../../../common/reaction";
import { IBlockArticleUseCase } from "../../../application/user/usecaseInterface/IBlockArticleUseCase";
export class ArticleController {
  constructor(
    private _createArticleUseCase: IArticleCreateUseCase,
    private _updateArticleUseCase: IUpdateArticleUseCase,
    private _deleteArticleUseCase: IDeleteArticleUseCase,
    private _getArticleUseCase: IGetArticleUseCase,
    private _addReactionUseCase: IAddReactionUseCase,
    private _blockArticleUseCase: IBlockArticleUseCase,
  ) {}

  async addArticle(req: Request, res: Response) {
    try {
      let imageUrl = req.file?.path ?? '';
      await this._createArticleUseCase.execute(req.params.userId, {
        ...req.body,
        image: imageUrl,
      });
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.ARTICLE_POSTED });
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

  async updateArticle(req: Request, res: Response) {
    try {
      const imageUrl = req.file?.path
      await this._updateArticleUseCase.execute(req.params.articleId, imageUrl ? {...req.body,image:imageUrl} : req.body);
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: false, message: SuccessMessage.ARTICLE_UPDATED });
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

  async DeleteArticleUseCase(req: Request, res: Response) {
    try {
      await this._deleteArticleUseCase.execute(req.params.articleId);
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.ARTICLE_DELETED });
    } catch (error) {
      console.log(error)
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

  async getArticles(req: Request, res: Response) {
    try {
      const result = await this._getArticleUseCase.execute(req.params.userId);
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

  async addReaction(req: Request, res: Response) {
    try {
      await this._addReactionUseCase.execute(
        req.params.articleId,
        req.params.userId,
        req.params.reaction,
      );
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({
          success: true,
          message:
            req.params.reaction == Reaction.LIKE
              ? SuccessMessage.ARTICLE_LIKED
              : SuccessMessage.ARTICLE_DISLIKED,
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

  async blockArticle(req: Request, res: Response) {
    try {
      await this._blockArticleUseCase.execute(
        req.params.articleId,
        req.params.userId,
      );
      res
        .status(StatusCode.SUCCESS_CODE)
        .json({ success: true, message: SuccessMessage.ARTICLE_BLOCKED });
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
