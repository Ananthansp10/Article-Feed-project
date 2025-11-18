export interface IBlockArticleUseCase {
  execute(articleId: string, userId: string): Promise<void>;
}
