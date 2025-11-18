export interface IUserProfileRequestDto{
    userName:string;
    phoneNumber:string;
    preference:string[] | string;
}

export interface IUserProfileResponseDto{
    userName:string;
    phoneNumber:string;
    email:string;
    preference:string[] | string;
}