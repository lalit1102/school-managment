import mongoose, { Schema, model, models } from "mongoose";

export type Role =
  | "admin"
  | "teacher"
  | "student"
  | "parent";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: Role;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "teacher", "student","parent"], default: "student" },
  },
  { timestamps: true }
);

const User = (models.User as mongoose.Model<IUser>) || model<IUser>("User", userSchema);

export default User;
