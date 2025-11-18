import { IPasswordHashing } from "../serviceInterface/IPasswordHashing";
import bcrypt from 'bcrypt'

export class PasswordHashing implements IPasswordHashing{

    passwordHash(password: string): Promise<string> {
        return bcrypt.hash(password,10)
    }
}