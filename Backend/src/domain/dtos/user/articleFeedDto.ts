import { Types } from "mongoose";

export interface IArticleFeedResponseDto {
  articleId: string;
  title: string;
  description: string;
  author: string | Types.ObjectId;
  type: string;
  image: string;
  isLiked: boolean;
  isDisliked: boolean;
  isBlocked: boolean;
  date:string;
}
