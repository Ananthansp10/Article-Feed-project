import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { StatusCode } from "../../common/statusCode";
import { ErrorMessage } from "../../common/error";
import { TokenGeneration } from "../../infrastructure/services/ServiceImplementation/tokenGeneration";
export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const accessToken = req.cookies.accessToken;
    const refreshToken = req.cookies.refreshToken;
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET as string;
    const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET as string;
    if (!accessToken) {
      res.status(StatusCode.NOT_FOUND).json({
        success: false,
        message: ErrorMessage.TOKEN_MISSING,
        isUnAuth: true,
      });
      return;
    }
    jwt.verify(
      accessToken,
      accessTokenSecret,
      (
        err: jwt.VerifyErrors | null,
        decodedToken: JwtPayload | string | undefined,
      ) => {
        if (err) {
          if (err.name == "TokenExpiredError") {
            if (!refreshToken) {
              res.status(StatusCode.UNAUTHORIZED).json({
                success: false,
                message: ErrorMessage.TOKEN_EXPIRED,
                isUnAuth: true,
              });
              return;
            }
            jwt.verify(
              refreshToken,
              refreshTokenSecret,
              (
                err: jwt.VerifyErrors | null,
                decodeToken: JwtPayload | string | undefined,
              ) => {
                if (err) {
                  if (err.name == "TokenExpiredError") {
                    res.status(StatusCode.UNAUTHORIZED).json({
                      success: false,
                      message: ErrorMessage.TOKEN_EXPIRED,
                      isUnAuth: true,
                    });
                    return;
                  }
                }
                if (typeof decodeToken === "object" && decodeToken !== null) {
                  const payload = decodeToken as { id: string; email: string };
                  const generateToken = new TokenGeneration();
                  const newAccessToken = generateToken.generateAccessToken(
                    payload.id,
                  );
                  res.cookie("accessToken", newAccessToken, {
                    httpOnly: true,
                    secure: true,
                    sameSite: "none",
                    maxAge: Number(process.env.ACCESS_TOKEN_SECRET),
                  });
                  return next();
                }
              },
            );
          }
        }
        return next();
      },
    );
  } catch (error) {
    console.log(error)
    return res.status(StatusCode.INTERNAL_SERVER).json({
      success: false,
      message: ErrorMessage.INTERNAL_SERVER_ERROR,
      isUnAuth: true,
    });
  }
};
