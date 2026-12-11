
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const paymentSchema = new mongoose.Schema(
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
        type: {
            type: String,
            enum: ["DAILY", "MONTHLY", "YEARLY", "TIFFIN", "SINGLE_MEAL"],
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: 0
        },
        method: {
            type: String,
            enum: ["CASH", "UPI", "ONLINE", "CARD"],
            required: true
        },
        transactionId: {
            type: String,
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: ["PENDING", "COMPLETED"],
            default: "COMPLETED",
            required: true
        },
        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: 500
        }
    },
    { timestamps: true }
);

paymentSchema.index({ messId: 1, date: -1 });
paymentSchema.index({ messId: 1, customerId: 1 });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
