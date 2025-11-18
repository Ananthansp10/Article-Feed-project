export interface IAddReactionUseCase {
  execute(articleId: string, userId: string, reation: string): Promise<void>;
}
