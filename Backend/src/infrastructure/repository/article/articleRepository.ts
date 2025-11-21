import { Types } from "mongoose";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { articleModel } from "../../models/articleModel";
import { IArticleFactory } from "../../factoryFunctions/factoryInterface/article/IArticleFactory";
import { Reaction } from "../../../common/reaction";

export class ArticleRepository implements IArticleRepository {
  constructor(private _articleFactory: IArticleFactory) {}

  async create(articleData: ArticleEntity): Promise<void> {
    await articleModel.create(articleData);
  }

  async findArticleByName(
    authorId: Types.ObjectId,
    articleName: string,
    type: string,
  ): Promise<ArticleEntity | null> {
    const result = await articleModel.findOne({
      author: authorId,
      title: articleName,
      type: type,
    });
    return result ? this._articleFactory.toDomain(result) : null;
  }

  async updateArticle(
    articleId: Types.ObjectId,
    articleData: ArticleEntity,
  ): Promise<void> {
    await articleModel.findByIdAndUpdate(articleId, { $set: articleData });
  }

  async findById(articleId: Types.ObjectId): Promise<ArticleEntity | null> {
    const result = await articleModel.findById(articleId);
    return result ? this._articleFactory.toDomain(result) : null;
  }

  async deleteArticle(articleId: Types.ObjectId): Promise<void> {
    await articleModel.findByIdAndUpdate(articleId, {
      $set: { isVisible: false },
    });
  }

  async getArticles(authorId: Types.ObjectId): Promise<ArticleEntity[] | []> {
    const articles = await articleModel.find({ author: authorId, isVisible: true });
    const result = articles.map((article) => {
      return this._articleFactory.toDomain(article);
    });
    return result.length > 0 ? result : [];
  }

  async addReations(
    articleId: Types.ObjectId,
    userId: string,
    reaction: string,
  ): Promise<void> {
    if (reaction == Reaction.LIKE) {
      const isLiked = await articleModel.findOne({
        _id: articleId,
        likes: { $in: userId },
      });
      if (isLiked) {
        await articleModel.findByIdAndUpdate(articleId, {
          $pull: { likes: userId },
        });
        return;
      }
      const isUserAddReaction = await articleModel.findOne({
        _id: articleId,
        disLikes: { $in: userId },
      });
      if (isUserAddReaction) {
        await articleModel.findByIdAndUpdate(articleId, {
          $pull: { disLikes: userId },
        });
      }
      await articleModel.findByIdAndUpdate(articleId, {
        $push: { likes: userId },
      });
    } else {
      const isDisliked = await articleModel.findOne({
        _id: articleId,
        disLikes: { $in: userId },
      });
      if (isDisliked) {
        await articleModel.findByIdAndUpdate(articleId, {
          $pull: { disLikes: userId },
        });
        return;
      }
      const isUserAddReaction = await articleModel.findOne({
        _id: articleId,
        likes: { $in: userId },
      });
      if (isUserAddReaction) {
        await articleModel.findByIdAndUpdate(articleId, {
          $pull: { likes: userId },
        });
      }
      await articleModel.findByIdAndUpdate(articleId, {
        $push: { disLikes: userId },
      });
    }
  }

  async blockArticle(articleId: Types.ObjectId, userId: string): Promise<void> {
    await articleModel.findByIdAndUpdate(articleId, {
      $push: { blocks: userId },
    });
  }
}
