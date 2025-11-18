export interface IUserRegisterRequestDto{
    userName:string;
    email:string;
    phoneNumber:string;
    preference:string[] | string;
    password:string;
}