import { AddReactionUseCase } from "../application/user/usecase/addReactionUseCase";
import { ArticleCreateUseCase } from "../application/user/usecase/articleCreateUseCase";
import { BlockArticleUseCase } from "../application/user/usecase/blockArticleUseCase";
import { DeleteArticleUseCase } from "../application/user/usecase/deleteArticleUseCase";
import { GetArticleUseCase } from "../application/user/usecase/getArticleUseCase";
import { UpdateArticleUseCase } from "../application/user/usecase/updateArticleUseCase";
import { ArticleFactory } from "../infrastructure/factoryFunctions/factoryImplementation/article/articleFactory";
import { ArticleRepository } from "../infrastructure/repository/article/articleRepository";
import { ArticleController } from "../interfaceAdapter/controllers/article/articleController";

const articleFactory = new ArticleFactory()
const articleRepo = new ArticleRepository(articleFactory)

const articleCreateUseCase = new ArticleCreateUseCase(articleRepo)
const updateArticleUseCase = new UpdateArticleUseCase(articleRepo)
const deleteArticleUseCase = new DeleteArticleUseCase(articleRepo)
const getArticleUseCase = new GetArticleUseCase(articleRepo)
const addReactionUseCase = new AddReactionUseCase(articleRepo)
const blockArticleUseCase = new BlockArticleUseCase(articleRepo)

export const articleController = new ArticleController(
    articleCreateUseCase,
    updateArticleUseCase,
    deleteArticleUseCase,
    getArticleUseCase,
    addReactionUseCase,
    blockArticleUseCase
)