import { title } from "process";
import { IArticleFeedResponseDto } from "../../../domain/dtos/user/articleFeedDto";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";

export class ArticleFeedMapper {
  static toResponse(
    articleData: ArticleEntity[],
    userId: string,
  ): IArticleFeedResponseDto[] {
    const result = articleData.map((article) => {
      return {
        articleId: article.articleId ?? "",
        title: article.title,
        description: article.description,
        type: article.type,
        image: article.image,
        isLiked: article.likes?.includes(userId) || false,
        isDisliked: article.disLikes?.includes(userId) || false,
        isBlocked: article.blocks?.includes(userId) || false,
        author: article.author,
        date: article.date
      };
    });
    return result;
  }
}
