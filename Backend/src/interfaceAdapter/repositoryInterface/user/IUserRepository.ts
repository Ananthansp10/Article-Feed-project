import { Types } from "mongoose";
import { IUserProfileRequestDto } from "../../../domain/dtos/user/userProfileDto";
import { UserEntity } from "../../../domain/entity/user/userEntity";
import { ArticleEntity } from "../../../domain/entity/article/articleEntity";

export interface IUserRepository {
  updateProfile(
    userId: Types.ObjectId,
    userProfileData: IUserProfileRequestDto,
  ): Promise<void>;
  getProfile(userId: Types.ObjectId): Promise<UserEntity | null>;
  getArticleFeed(
    authorId: Types.ObjectId,
    preference: string[] | string,
  ): Promise<ArticleEntity[] | null>;
}
