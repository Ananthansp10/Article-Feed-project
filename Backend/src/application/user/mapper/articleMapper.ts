import { IArticleResponseDto } from "../../../domain/dtos/article/articleDto";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";

export class ArticleMapper{

    static toResponse(articleData:ArticleEntity):IArticleResponseDto{
        return {
            articleId:articleData.articleId ?? '',
            title:articleData.title,
            description:articleData.description,
            author:articleData.author,
            type:articleData.type,
            likes:articleData.likes,
            dislikes:articleData.disLikes,
            blocks:articleData.blocks,
            date:articleData.date,
            image:articleData.image
        }
    }
}