

export const USER_API = {
    REGISTER : `/user/register`,
    SIGNIN : `/user/signin`,
    LOGOUT : `/user/signout`,
    GET_PROFILE : (userId:string) => `/user/get-profile/${userId}`,
    UPDATE_PROFILE : (userId:string) => `/user/update-profile/${userId}`,
    CHANGE_PASSWORD : (userId:string) => `/user/change-password/${userId}`,
    GET_ARTICLE_FEED : (userId:string) => `/user/get-article-feed/${userId}`
}