import { ArticleEntity } from "../../../../domain/entity/article/articleEntity";
import { ArticleModelData } from "../../../databaseData/articleModelData";

export interface IArticleFactory {
  toDomain(articleData: ArticleModelData): ArticleEntity;
}
