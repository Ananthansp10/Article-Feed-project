import { Types } from "mongoose";

export interface ArticleModelData{
    _id:Types.ObjectId;
    title:string;
    description:string;
    author:Types.ObjectId;
    type:string;
    likes:string[];
    disLikes:string[];
    blocks:string[];
    isVisible:boolean;
    date:string;
    image:string;
}