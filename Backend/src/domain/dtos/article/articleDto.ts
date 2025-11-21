import { Types } from "mongoose";

export interface IArticleRequestDto {
  title: string;
  description: string;
  author: string;
  image?: string;
  likes?: string[];
  dislikes?: string[];
  blocks?: string[];
  type: string;
  date?: string;
}

export interface IArticleResponseDto {
  articleId: string;
  title: string;
  description: string;
  author: string | Types.ObjectId;
  image: string;
  likes: string[];
  dislikes: string[];
  blocks: string[];
  type: string;
  date: string;
}
