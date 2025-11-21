import { ARTICLE_API } from "@/apiUrl/articleApi"
import { api } from "@/config/axiosConfig"

export const createArticle = async (userId:string,data:FormData) => {
    try {
       return await api.post(ARTICLE_API.CREATE_ARTICLE(userId),data,{
              headers: {
            "Content-Type": "multipart/form-data",
          }
       })
    } catch (error) {
        throw error
    }
}

export const getArticle = async (userId:string) => {
  try {
    return await api.get(ARTICLE_API.GET_ARTICLE(userId))
  } catch (error) {
    throw error
  }
}

export const deleteArticle = async (articleId:string) => {
  try {
    return await api.post(ARTICLE_API.DELETE_ARTICLE(articleId))
  } catch (error) {
    throw error
  }
}

export const addReaction = async (articleId:string,userId:string,reaction:string) => {
  try {
    return await api.post(ARTICLE_API.ADD_REACTION(articleId,userId,reaction))
  } catch (error) {
    throw error
  }
}

export const blockArticle = async (articleId:string,userId:string) => {
  try {
    return await api.post(ARTICLE_API.BLOCK_ARTICLE(articleId,userId))
  } catch (error) {
    throw error
  }
}

export const updateArticle = async (articleId:string,data:FormData) => {
  try {
    return await api.put(ARTICLE_API.UPDATE_ARTICLE(articleId),data,{
      headers: {
            "Content-Type": "multipart/form-data",
          }
    })
  } catch (error) {
    throw error
  }
}