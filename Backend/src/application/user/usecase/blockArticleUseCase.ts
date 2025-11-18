import mongoose from "mongoose";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IBlockArticleUseCase } from "../usecaseInterface/IBlockArticleUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";

export class BlockArticleUseCase implements IBlockArticleUseCase {
  constructor(private _articleRepo: IArticleRepository) {}

  async execute(articleId: string, userId: string): Promise<void> {
    try {
      const article = await this._articleRepo.findById(
        new mongoose.Types.ObjectId(articleId),
      );
      if (!article) {
        throw new CustomError(
          ErrorMessage.ARTICLE_NOT_EXIST,
          StatusCode.NOT_FOUND,
        );
      } else {
        await this._articleRepo.blockArticle(
          new mongoose.Types.ObjectId(articleId),
          userId,
        );
      }
    } catch (error) {
      throw error;
    }
  }
}
