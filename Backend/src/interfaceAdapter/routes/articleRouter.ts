import express from "express";
import { articleController } from "../../dependencyInjection/article";
import upload from "../../config/multerConfig";
import { verifyToken } from "../middlewares/verifyTokenMiddleware";
const router = express.Router();

router.post(
  "/create-article/:userId",
  verifyToken,
  upload.single("image"),
  (req, res) => articleController.addArticle(req, res),
);

router.put("/update-article/:articleId",
   verifyToken,
   upload.single("image"),
   (req, res) =>
  articleController.updateArticle(req, res),
);

router.post("/delete-article/:articleId", verifyToken, (req, res) =>
  articleController.DeleteArticleUseCase(req, res),
);

router.get("/get-article/:userId", verifyToken, (req, res) =>
  articleController.getArticles(req, res),
);

router.post(
  "/add-reaction/:articleId/:userId/:reaction",
  verifyToken,
  (req, res) => articleController.addReaction(req, res),
);

router.post(
  "/block-article/:articleId/:userId", verifyToken, (req, res) =>
    articleController.blockArticle(req, res)
)

export default router;
