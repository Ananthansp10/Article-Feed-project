import mongoose from "mongoose";

const mongoUrl = process.env.MONGO_URL ?? "";

export const db = () => {
  mongoose
    .connect(mongoUrl)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log(err);
    });
};
