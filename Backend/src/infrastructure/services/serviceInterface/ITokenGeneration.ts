export interface ITokenGeneration {
  generateAccessToken(userId: string): string;
  generateRefreshToken(userId: string): string;
}
