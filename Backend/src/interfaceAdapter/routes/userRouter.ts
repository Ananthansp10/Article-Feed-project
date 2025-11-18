import express from "express";
import {
  userAuthController,
  userController,
} from "../../dependencyInjection/user";
import { verifyToken } from "../middlewares/verifyTokenMiddleware";
const router = express.Router();

router.post("/register", (req, res) =>
  userAuthController.userRegister(req, res),
);

router.post("/signin", (req, res) => userAuthController.userLogin(req, res));

router.post("/signout", verifyToken, (req, res) =>
  userAuthController.userLogout(req, res),
);

router.post("/change-password/:userId", verifyToken, (req, res) =>
  userAuthController.changePassword(req, res),
);

router.post("/update-profile/:userId", verifyToken, (req, res) =>
  userController.updateProfile(req, res),
);

router.get("/get-profile/:userId", verifyToken, (req, res) =>
  userController.getProfile(req, res),
);

router.get("/get-article-feed/:userId", verifyToken, (req, res) =>
  userController.getArticleFeeds(req, res),
);

export default router;
