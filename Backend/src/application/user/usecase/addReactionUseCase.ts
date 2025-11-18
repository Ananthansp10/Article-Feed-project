import mongoose from "mongoose";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IAddReactionUseCase } from "../usecaseInterface/IAddReactionUseCase";

export class AddReactionUseCase implements IAddReactionUseCase {
  constructor(private _articleRepo: IArticleRepository) {}

  async execute(
    articleId: string,
    userId: string,
    reation: string,
  ): Promise<void> {
    try {
      await this._articleRepo.addReations(
        new mongoose.Types.ObjectId(articleId),
        userId,
        reation,
      );
    } catch (error) {
      throw error;
    }
  }
}
