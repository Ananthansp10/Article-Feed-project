import { IArticleResponseDto } from "../../../domain/dtos/article/articleDto";

export interface IGetArticleUseCase {
  execute(userId: string): Promise<IArticleResponseDto[] | []>;
}
