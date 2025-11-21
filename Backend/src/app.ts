import express from "express";
import dotenv from "dotenv";
import userRouter from "./interfaceAdapter/routes/userRouter";
import articleRouter from "./interfaceAdapter/routes/articleRouter";
import cors from "cors";
import cookieParser from 'cookie-parser'
const app = express();

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONT_END_URL,
    credentials: true,
    methods:["GET","POST","PUT","DELETE"]
  }),
);

app.use("/api/user", userRouter);
app.use("/api/article", articleRouter);

export default app;
