import { IUserProfileResponseDto } from "../../../domain/dtos/user/userProfileDto";
import { UserEntity } from "../../../domain/entity/user/userEntity";

export class ProfileMapper{

    static toResponse(userProfile:UserEntity):IUserProfileResponseDto{
        return {
            userName:userProfile.userName,
            email:userProfile.email,
            phoneNumber:userProfile.phoneNumber,
            preference:userProfile.preference
        }
    }
}