import { ArticleEntity } from "../../../../domain/entity/article/articleEntity";
import { ArticleModelData } from "../../../databaseData/articleModelData";
import { IArticleFactory } from "../../factoryInterface/article/IArticleFactory";

export class ArticleFactory implements IArticleFactory{

    toDomain(articleData: ArticleModelData): ArticleEntity {
        return new ArticleEntity({articleId:articleData._id.toString(),
            title:articleData.title,
            description:articleData.description,
            type:articleData.type,
            author:articleData.author.toString(),
            likes:articleData.likes,
            dislikes:articleData.disLikes,
            blocks:articleData.blocks,
            date:articleData.date,
            isVisible:articleData.isVisible,
            image:articleData.image})
    }
}