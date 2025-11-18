export interface IChangePasswordUseCase {
  execute(userId: string, password: string): Promise<void>;
}
