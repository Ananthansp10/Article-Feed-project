import { Types } from "mongoose";

export interface UserModelData{
    _id:Types.ObjectId;
    userName:string;
    email:string;
    phoneNumber:string;
    preference:string[] | string;
    password:string;
    createdAt:Date;
    updatedAt:Date;
}