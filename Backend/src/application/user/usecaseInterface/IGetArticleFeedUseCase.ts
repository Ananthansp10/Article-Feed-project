import { IArticleFeedResponseDto } from "../../../domain/dtos/user/articleFeedDto";

export interface IGetArticleFeedUseCase {
  execute(userId: string): Promise<IArticleFeedResponseDto[] | []>;
}
