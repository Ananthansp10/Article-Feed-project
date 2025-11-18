import { UserEntity } from "../../../../domain/entity/user/userEntity";
import { UserModelData } from "../../../databaseData/userModelData";

export interface IUserFactory {
  toDomain(userData: UserModelData): UserEntity;
}
