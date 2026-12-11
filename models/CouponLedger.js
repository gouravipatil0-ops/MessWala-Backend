
import mongoose from "mongoose";

const couponLedgerSchema = new mongoose.Schema(
    {
        customerId: {
            type: String,
            required: true,
            index: true
        },

        transactionType: {
            type: String,
            required: true,
            enum: ["CREDIT", "DEBIT"]
        },

        source: {
            type: String,
            required: true,
            enum: [
                "MANUAL_ADD",
                "MANUAL_REMOVE",
                "SET_BALANCE",
                "MEAL_USAGE",
                "REFUND",
                "EXPIRY"
            ]
        },

        couponCount: {
            type: Number,
            required: true,
            min: 1
        },

        previousBalance: {
            type: Number,
            required: true,
            min: 0
        },

        newBalance: {
            type: Number,
            required: true,
            min: 0
        },

        remarks: {
            type: String,
            trim: true,
            default: "",
            maxlength: 200
        }
    },
    {
        timestamps: true
    }
);

couponLedgerSchema.index({ customerId: 1, createdAt: -1 });

const CouponLedger = mongoose.model("CouponLedger", couponLedgerSchema);

export default CouponLedger;