import { CustomError } from "../../../common/customError";
import { ErrorMessage } from "../../../common/error";
import { StatusCode } from "../../../common/statusCode";
import { IUserRegisterRequestDto } from "../../../domain/dtos/user/userRegisterDto";
import { UserEntity } from "../../../domain/entity/user/userEntity";
import { IPasswordHashing } from "../../../infrastructure/services/serviceInterface/IPasswordHashing";
import { IUserAuthRepository } from "../../../interfaceAdapter/repositoryInterface/user/IUserAuthRepository";
import { IUserRegisterUseCase } from "../usecaseInterface/IUserRegisterUsecase";

export class UserRegisterUseCase implements IUserRegisterUseCase{

    constructor(
        private _userAuthRepo:IUserAuthRepository,
        private _hashPassword:IPasswordHashing
    ){}

    async execute(userData: IUserRegisterRequestDto): Promise<void> {
        try {
            const isUserExist = await this._userAuthRepo.findUser(userData.email,userData.phoneNumber)
            if(isUserExist){
                if(isUserExist.email == userData.email){
                    throw new CustomError(ErrorMessage.EMAIL_EXIST,409)
                }
                if(isUserExist.phoneNumber == userData.phoneNumber){
                    throw new CustomError(ErrorMessage.PHONENUMBER_EXIST,StatusCode.CONFLICT)
                }
            }else{
                let hashedPassword = await this._hashPassword.passwordHash(userData.password)
                let user = new UserEntity({...userData,password:hashedPassword})
                await this._userAuthRepo.create(user)
            }
        } catch (error) {
            throw error
        }
    }
}