import { IArticleRequestDto } from "../../../domain/dtos/article/articleDto";

export interface IUpdateArticleUseCase {
  execute(articleId: string, articleData: IArticleRequestDto): Promise<void>;
}
