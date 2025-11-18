import mongoose from "mongoose";
import { IUserAuthRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserAuthRepository";
import { IUserRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserRepository";
import { IGetArticleFeedUseCase } from "../usecaseInterface/IGetArticleFeedUseCase";
import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import { ArticleFeedMapper } from "../mapper/articleFeedMapper";
import { IArticleFeedResponseDto } from "../../../domain/dtos/user/articleFeedDto";

export class GetArticleFeedUseCase implements IGetArticleFeedUseCase {
  constructor(
    private _userAuthRepo: IUserAuthRepository,
    private _userRepo: IUserRepository,
  ) {}

  async execute(userId: string): Promise<IArticleFeedResponseDto[] | []> {
    try {
      const userDetails = await this._userAuthRepo.findById(
        new mongoose.Types.ObjectId(userId),
      );
      if (!userDetails) {
        throw new CustomError(
          ErrorMessage.USER_NOT_FOUND,
          StatusCode.NOT_FOUND,
        );
      } else {
        const articles = await this._userRepo.getArticleFeed(
          new mongoose.Types.ObjectId(userId),
          userDetails.preference,
        );
        return articles && articles?.length > 0
          ? ArticleFeedMapper.toResponse(articles, userId)
          : [];
      }
    } catch (error) {
      throw error;
    }
  }
}
