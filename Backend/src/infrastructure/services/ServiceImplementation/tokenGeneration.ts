import { ITokenGeneration } from "../serviceInterface/ITokenGeneration";
import jwt from 'jsonwebtoken'

export class TokenGeneration implements ITokenGeneration{

    generateAccessToken(userId: string): string {
        let accessTokenSecret = process.env.ACCESS_TOKEN_SECRET ?? ''
        return jwt.sign({id:userId},accessTokenSecret,{expiresIn:"2d"})
    }

    generateRefreshToken(userId: string): string {
        let refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET ?? ''
        return jwt.sign({id:userId},refreshTokenSecret,{expiresIn:"7d"})
    }
}