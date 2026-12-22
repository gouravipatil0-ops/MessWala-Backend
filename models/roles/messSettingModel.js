
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const messSettingsSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => randomUUID(),
    },

    messId: {
      type: String,
      ref: "Mess",
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const MessSettings = mongoose.model(
  "MessSettings",
  messSettingsSchema
);

export default MessSettings;
