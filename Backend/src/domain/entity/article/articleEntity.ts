import { Types } from "mongoose";

interface IArticleData {
  articleId?: string;
  title: string;
  description: string;
  author: Types.ObjectId;
  image: string;
  likes?: string[];
  dislikes?: string[];
  blocks?: string[];
  type: string;
  isVisible: boolean;
  date: string;
}

export class ArticleEntity {
  public articleId?: string;
  public title: string;
  public description: string;
  public author: Types.ObjectId;
  public image: string;
  public likes?: string[];
  public disLikes?: string[];
  public blocks?: string[];
  public isVisible: boolean;
  public type: string;
  public date: string;

  constructor(public articleData: IArticleData) {
    this.articleId = articleData.articleId;
    this.title = articleData.title;
    this.description = articleData.description;
    this.author = articleData.author;
    this.image = articleData.image;
    this.likes = articleData.likes ?? [];
    this.disLikes = articleData.dislikes ?? [];
    this.blocks = articleData.blocks ?? [];
    this.isVisible = articleData.isVisible;
    this.type = articleData.type;
    this.date = articleData.date;
  }
}
