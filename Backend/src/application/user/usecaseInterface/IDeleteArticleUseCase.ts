export interface IDeleteArticleUseCase {
  execute(articleId: string): Promise<void>;
}
