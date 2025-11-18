export interface IPasswordHashing {
  passwordHash(password: string): Promise<string>;
}
