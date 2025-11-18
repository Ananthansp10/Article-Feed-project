import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
    },
    preference: [
      {
        type: String,
      },
    ],
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const userModel = mongoose.model("users", userSchema);
