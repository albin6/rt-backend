import { Schema, model, Document, Types } from "mongoose";
import { UserRole } from "../../../../core/entities/user.entity";

export interface IUserDocument extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUserDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: {
      type: String,
      enum: ["set-executive", "rnd-associate", "head", "lead", "admin"],
      required: true,
      default: "set-executive",
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const UserModel = model<IUserDocument>("User", UserSchema);
