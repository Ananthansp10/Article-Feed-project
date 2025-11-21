'use client'

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserData{
    userName:string;
    email:string;
    userId:string;
    preference:string[] | string;
}

const getUserFromStorage = (): UserData | null => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("userDetails");
    if (stored) {
      return JSON.parse(stored);
    }
  }
  return null;
};
const parsedUserDetails = getUserFromStorage() || null

interface InitialData{
    isAuthenticated:boolean;
    user:UserData | null;
}

const initialState : InitialData = {
    isAuthenticated:parsedUserDetails ? true : false,
    user:parsedUserDetails
}

const userSlice = createSlice({
    name:'user',
    initialState,
    reducers:{
        login : (state,action:PayloadAction<UserData>) => {
            state.isAuthenticated = true
            state.user = action.payload
            localStorage.setItem("userDetails",JSON.stringify(action.payload))
        },
        logout : (state) => {
            state.isAuthenticated = false
            state.user = null
            localStorage.removeItem("userDetails")
        }
    }
})

export const {login,logout} = userSlice.actions
export default userSlice.reducer