import { Types } from "mongoose";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";
import { IUserProfileRequestDto } from "../../../domain/dtos/user/userProfileDto";

export interface IArticleRepository {
  create(articleData: ArticleEntity): Promise<void>;
  findArticleByName(
    authorId: Types.ObjectId,
    articleName: string,
    type: string,
  ): Promise<ArticleEntity | null>;
  updateArticle(
    articleId: Types.ObjectId,
    articleData: ArticleEntity,
  ): Promise<void>;
  findById(articleId: Types.ObjectId): Promise<ArticleEntity | null>;
  deleteArticle(articleId: Types.ObjectId): Promise<void>;
  getArticles(authorId: Types.ObjectId): Promise<ArticleEntity[] | null>;
  addReations(
    articleId: Types.ObjectId,
    userId: string,
    reaction: string,
  ): Promise<void>;
  blockArticle(articleId: Types.ObjectId, userId: string): Promise<void>;
}
