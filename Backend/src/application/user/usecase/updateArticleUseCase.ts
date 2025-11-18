import mongoose from "mongoose";
import { IArticleRequestDto } from "../../../domain/dtos/article/articleDto";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IUpdateArticleUseCase } from "../usecaseInterface/IUpdateArticleUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";

export class UpdateArticleUseCase implements IUpdateArticleUseCase {
  constructor(private _articleRepo: IArticleRepository) {}

  async execute(
    articleId: string,
    articleData: IArticleRequestDto,
  ): Promise<void> {
    try {
      const isArticleExist = this._articleRepo.findById(
        new mongoose.Types.ObjectId(articleId),
      );
      if (!isArticleExist) {
        throw new CustomError(
          ErrorMessage.ARTICLE_NOT_EXIST,
          StatusCode.NOT_FOUND,
        );
      } else {
        let currentDate = new Date().toISOString().split("T")[0];
        const article = new ArticleEntity({
          ...articleData,
          date: articleData.date ? articleData.date : currentDate,
          isVisible: true,
        });
        await this._articleRepo.updateArticle(
          new mongoose.Types.ObjectId(articleId),
          article,
        );
      }
    } catch (error) {
      throw error;
    }
  }
}
