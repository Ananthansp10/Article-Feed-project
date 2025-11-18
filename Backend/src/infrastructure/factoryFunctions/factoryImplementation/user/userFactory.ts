import { UserEntity } from "../../../../domain/entity/user/userEntity";
import { UserModelData } from "../../../databaseData/userModelData";
import { IUserFactory } from "../../factoryInterface/user/IUserFactory";

export class UserFactory implements IUserFactory{

   toDomain(userData:UserModelData):UserEntity{
        return new UserEntity({
            userId:userData._id.toString(),
            userName:userData.userName,
            email:userData.email,
            phoneNumber:userData.phoneNumber,
            preference:userData.preference,
            password:userData.password
        })
    }
}