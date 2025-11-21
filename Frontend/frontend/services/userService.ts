

import { USER_API } from "@/apiUrl/userApi"
import { api } from "@/config/axiosConfig"

interface UserData{
    userName:string;
    email:string;
    phoneNumber:string;
    preference:string[] | string;
    password:string;
}

interface SigninData{
    email:string;
    password:string;
}

export const register = async (data:UserData) => {
    try {
        return await api.post(USER_API.REGISTER,data)
    } catch (error) {
        throw error
    }
}

export const signin = async (data:SigninData) => {
    try {
        return await api.post(USER_API.SIGNIN,data)
    } catch (error) {
        throw error
    }
}

export const UserLogout = async () => {
    try {
        return await api.post(USER_API.LOGOUT)
    } catch (error) {
        throw error
    }
}

export const getProfile = async (userId:string) => {
    try {
        return await api.get(USER_API.GET_PROFILE(userId))
    } catch (error) {
        throw error
    }
}

export const updateProfile = async (userId:string,data:{userName:string,phoneNumber:string,preference:string[] | string}) => {
    try {
       return await api.post(USER_API.UPDATE_PROFILE(userId),data)
    } catch (error) {
        throw error
    }
}

export const changePassword = async (userId:string,password:string) => {
    try {
        return await api.post(USER_API.CHANGE_PASSWORD(userId),{password:password})
    } catch (error) {
        throw error
    }
}

export const getArticleFeed = async (userId:string) => {
    try {
       return await api.get(USER_API.GET_ARTICLE_FEED(userId)) 
    } catch (error) {
        throw error
    }
}