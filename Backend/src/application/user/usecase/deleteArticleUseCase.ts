import mongoose from "mongoose";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IDeleteArticleUseCase } from "../usecaseInterface/IDeleteArticleUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";

export class DeleteArticleUseCase implements IDeleteArticleUseCase {
  constructor(private _articleRepo: IArticleRepository) {}

  async execute(articleId: string): Promise<void> {
    const articleExist = await this._articleRepo.findById(
      new mongoose.Types.ObjectId(articleId),
    );
    if (!articleExist) {
      throw new CustomError(
        ErrorMessage.ARTICLE_NOT_EXIST,
        StatusCode.NOT_FOUND,
      );
    } else {
      await this._articleRepo.deleteArticle(
        new mongoose.Types.ObjectId(articleId),
      );
    }
  }
}
