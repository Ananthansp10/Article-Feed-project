import { Types } from "mongoose";
import {
  IUserProfileRequestDto,
  IUserProfileResponseDto,
} from "../../../domain/dtos/user/userProfileDto";
import { IUserRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserRepository";
import { userModel } from "../../models/userModel";
import { UserEntity } from "../../../domain/entity/user/userEntity";
import { IUserFactory } from "../../factoryFunctions/factoryInterface/user/IUserFactory";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";
import { articleModel } from "../../models/articleModel";
import { IArticleFactory } from "../../factoryFunctions/factoryInterface/article/IArticleFactory";

export class UserRepository implements IUserRepository {
  constructor(
    private _userFactory: IUserFactory,
    private _articleFactory: IArticleFactory,
  ) {}

  async updateProfile(
    userId: Types.ObjectId,
    userProfileData: IUserProfileRequestDto,
  ): Promise<void> {
    await userModel.findByIdAndUpdate(userId, {
      $set: {
        userName: userProfileData.userName,
        phoneNumber: userProfileData.phoneNumber,
        preference: userProfileData.preference,
      },
    });
  }

  async getProfile(userId: Types.ObjectId): Promise<UserEntity | null> {
    let result = await userModel.findById(userId);
    return result ? this._userFactory.toDomain(result) : null;
  }

  async getArticleFeed(
    authorId: Types.ObjectId,
    preference: string[] | string,
  ): Promise<ArticleEntity[] | null> {
    let articles = await articleModel.find({
      author: { $ne: authorId },
      type: { $in: preference },
      isVisible: true,
      blocks: { $nin: authorId.toString() },
    });
    let result = articles.map((article) => {
      return this._articleFactory.toDomain(article);
    });
    return result.length > 0 ? result : null;
  }
}
