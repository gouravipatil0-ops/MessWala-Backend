
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import { MealType, SubscriptionStatus } from "../../shared/enums.js";

const subscriptionSchema = new mongoose.Schema(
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

    customerId: {
      type: String,
      ref: "Customer",
      required: true,
    },

    mealTypes: {
      type: [String],
      enum: Object.values(MealType),
      required: true,
    },

    pricePaise: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPaise: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: Object.values(SubscriptionStatus),
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
