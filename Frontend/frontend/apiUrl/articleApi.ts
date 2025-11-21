

export const ARTICLE_API = {
    CREATE_ARTICLE : (userId:string) => `/article/create-article/${userId}`,
    GET_ARTICLE : (userId:string) => `/article/get-article/${userId}`,
    DELETE_ARTICLE : (articleId:string) => `/article/delete-article/${articleId}`,
    ADD_REACTION : (articleId:string,userId:string,reaction:string) => `/article/add-reaction/${articleId}/${userId}/${reaction}`,
    BLOCK_ARTICLE : (articleId:string,userId:string) => `/article/block-article/${articleId}/${userId}`,
    UPDATE_ARTICLE : (articleId:string) => `/article/update-article/${articleId}`
}