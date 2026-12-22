
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import { MealType } from "../shared/enums.js";

const dailyMealSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: () => randomUUID()
        },

        messId: {
            type: String,
            ref: "Mess",
            required: true
        },

        customerId: {
            type: String,
            ref: "Customer",
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        mealType: {
            type: String,
            enum: Object.values(MealType),
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        amount: {
            type: Number,
            required: true,
            min: 0
        },

        paymentMethod: {
            type: String,
            enum: ["CASH", "UPI", "ONLINE"],
            required: true
        },

        paymentStatus: {
            type: String,
            enum: ["PAID", "PENDING"],
            default: "PENDING",
            required: true
        },

        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: 300
        }
    },
    {
        timestamps: true
    }
);

dailyMealSchema.index({ messId: 1, date: 1 });
dailyMealSchema.index({ messId: 1, customerId: 1, date: 1 });

const DailyMeal = mongoose.model("DailyMeal", dailyMealSchema);

export default DailyMeal;
