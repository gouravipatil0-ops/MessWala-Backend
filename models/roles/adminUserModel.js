
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import { Role } from "../shared/enums.js";

const adminUserSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => randomUUID(),
    },

    messId: {
      type: String,
      ref: "Mess",
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    passwordHash: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: Object.values(Role),
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const AdminUser = mongoose.model("AdminUser", adminUserSchema);

export default AdminUser;
