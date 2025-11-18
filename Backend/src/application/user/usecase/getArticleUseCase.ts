import mongoose from "mongoose";
import { IArticleResponseDto } from "../../../domain/dtos/article/articleDto";
import { IArticleRepository } from "../../../interfaceAdapter/repositoryInterface/article/IArticleRepository";
import { IGetArticleUseCase } from "../usecaseInterface/IGetArticleUseCase";
import { ArticleMapper } from "../mapper/articleMapper";

export class GetArticleUseCase implements IGetArticleUseCase{

    constructor(private _articleRepo:IArticleRepository){}

    async execute(userId: string): Promise<IArticleResponseDto[] | []> {
        const articles = await this._articleRepo.getArticles(new mongoose.Types.ObjectId(userId))
        if(!articles || articles?.length == 0){
            return []
        }else{
            const result = articles?.map((article)=>{
                return ArticleMapper.toResponse(article)
            })
            return result
        }
    }
}