
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import { CustomerStatus } from "../shared/enums.js";

const customerSchema = new mongoose.Schema(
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

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

   status: {
     type: String,
     enum: Object.values(CustomerStatus),
     required: true,
   },
  },
  {
    timestamps: true,
  }
);

customerSchema.index({ messId: 1, mobile: 1 });
customerSchema.index({ messId: 1, fullName: 1 });

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;
