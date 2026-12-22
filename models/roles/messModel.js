
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const messSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => randomUUID(),
    },

    messName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    mobile: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Mess = mongoose.model("Mess", messSchema);

export default Mess;
