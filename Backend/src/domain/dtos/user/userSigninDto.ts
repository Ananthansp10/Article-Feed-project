export interface IUserSigninRequestDto {
  email: string;
  password: string;
}

export interface IUserSigninResponseDto {
  userData: {
    userId: string;
    userName: string;
    email: string;
    preference:string[] | string;
  };
  accessToken: string;
  refreshToken: string;
}
