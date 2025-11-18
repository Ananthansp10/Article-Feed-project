import { IArticleRequestDto } from "../../../domain/dtos/article/articleDto";

export interface IArticleCreateUseCase {
  execute(userId: string, articleData: IArticleRequestDto): Promise<void>;
}
