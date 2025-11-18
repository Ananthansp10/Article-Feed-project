import express from "express";
import dotenv from "dotenv";
import userRouter from "./interfaceAdapter/routes/userRouter";
import articleRouter from "./interfaceAdapter/routes/articleRouter";
import cors from "cors";
const app = express();

dotenv.config();

app.use(express.json());
app.use(express.urlencoded());

app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);

app.use("/api/user", userRouter);
app.use("/api/article", articleRouter);

export default app;
