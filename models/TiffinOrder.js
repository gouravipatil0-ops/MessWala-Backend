
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const tiffinOrderSchema = new mongoose.Schema(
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

        tiffinType: {
            type: String,
            enum: [
                "BREAKFAST",
                "LUNCH",
                "DINNER"
            ],
            required: true
        },

        date: {
            type: Date,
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

        deliveryType: {
            type: String,
            enum: ["PICKUP", "DELIVERY"],
            default: "PICKUP",
            required: true
        },

        paymentMethod: {
            type: String,
            enum: ["CASH", "UPI", "ONLINE", "CARD"],
            required: true
        },

        paymentStatus: {
            type: String,
            enum: ["PAID", "PENDING"],
            default: "PENDING",
            required: true
        },

        orderStatus: {
            type: String,
            enum: ["PREPARING", "READY", "PICKED_UP"],
            default: "PREPARING",
            required: true
        }
    },
    {
        timestamps: true
    }
);

tiffinOrderSchema.index({ messId: 1, date: 1 });
tiffinOrderSchema.index({ messId: 1, customerId: 1, date: 1 });

const TiffinOrder = mongoose.model("TiffinOrder", tiffinOrderSchema);

export default TiffinOrder;