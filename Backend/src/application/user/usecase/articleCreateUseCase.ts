import mongoose from "mongoose";
import { IArticleRequestDto } from "../../../domain/dtos/article/articleDto";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IArticleCreateUseCase } from "../usecaseInterface/IArticleCreateUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";

export class ArticleCreateUseCase implements IArticleCreateUseCase {
  constructor(private _articleRepo: IArticleRepository) {}

  async execute(
    userId: string,
    articleData: IArticleRequestDto,
  ): Promise<void> {
    try {
      const articleExist = await this._articleRepo.findArticleByName(
        new mongoose.Types.ObjectId(userId),
        articleData.title,
        articleData.type,
      );
      if (articleExist) {
        throw new CustomError(ErrorMessage.ARTICLE_EXIST, StatusCode.CONFLICT);
      }
      const currentDate = new Date().toISOString().split("T")[0];
      const article = new ArticleEntity({
        ...articleData,
        image : articleData.image ? articleData.image : '',
        author:new mongoose.Types.ObjectId(userId),
        likes:[],
        dislikes:[],
        blocks:[],
        date: currentDate,
        isVisible: true,
      });
      console.log(article)
      await this._articleRepo.create(article);
    } catch (error) {
      throw error;
    }
  }
}
