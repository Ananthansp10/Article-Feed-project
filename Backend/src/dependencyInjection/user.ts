import { UserAuthRepository } from "../infrastructure/repository/user/userAuthRepository";
import { UserFactory } from "../infrastructure/factoryFunctions/factoryImplementation/user/userFactory";
import { UserAuthController } from "../interfaceAdapter/controllers/user/authController";
import { UserRegisterUseCase } from "../application/auth/usecase/userRegisterUseCase";
import { PasswordHashing } from "../infrastructure/services/ServiceImplementation/passwordHahing";
import { TokenGeneration } from "../infrastructure/services/ServiceImplementation/tokenGeneration";
import { UserSigninUseCase } from "../application/auth/usecase/userSigninUseCase";
import { ChangePasswordUseCase } from "../application/auth/usecase/changePasswordUseCase";
import { UserController } from "../interfaceAdapter/controllers/user/userController";
import { UserRepository } from "../infrastructure/repository/user/userRepository";
import { UpdateProfileUseCase } from "../application/user/usecase/updateProfileUseCase";
import { GetProfileUseCase } from "../application/user/usecase/getProfileUseCase";
import { ArticleFactory } from "../infrastructure/factoryFunctions/factoryImplementation/article/articleFactory";
import { GetArticleFeedUseCase } from "../application/user/usecase/getArticleFeedUseCase";

const userFactory = new UserFactory();
const userAuthRepo = new UserAuthRepository(userFactory);
const hashPassword = new PasswordHashing();
const tokenGeneration = new TokenGeneration();
const articleFactory = new ArticleFactory();
const userRepo = new UserRepository(userFactory, articleFactory);

const userRegisterUseCase = new UserRegisterUseCase(userAuthRepo, hashPassword);
const userSigninUseCase = new UserSigninUseCase(userAuthRepo, tokenGeneration);
const changePasswordUseCase = new ChangePasswordUseCase(
  userAuthRepo,
  hashPassword,
);

const updateProfileUseCase = new UpdateProfileUseCase(userRepo);
const getProfileUseCase = new GetProfileUseCase(userRepo);
const getArticleFeedUseCase = new GetArticleFeedUseCase(userAuthRepo, userRepo);

export const userAuthController = new UserAuthController(
  userRegisterUseCase,
  userSigninUseCase,
  changePasswordUseCase,
);

export const userController = new UserController(
  updateProfileUseCase,
  getProfileUseCase,
  getArticleFeedUseCase,
);
