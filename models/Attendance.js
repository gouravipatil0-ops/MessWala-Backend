
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import { MealType } from "../shared/enums.js";

const attendanceSchema = new mongoose.Schema(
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

        status: {
            type: String,
            enum: ["PRESENT", "ABSENT", "PENDING"],
            default: "PENDING",
            required: true
        }
    },
    {
        timestamps: true
    }
);

attendanceSchema.index(
    { messId: 1, customerId: 1, date: 1, mealType: 1 },
    { unique: true }
);

attendanceSchema.index({ messId: 1, date: 1, mealType: 1 });

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;
