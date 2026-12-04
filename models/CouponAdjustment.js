import mongoose from 'mongoose';

const couponAdjustmentSchema = new mongoose.Schema(
    {
        customerId: {
            type: String,
            required: true,
            index: true
        },action: {
            type: String,
            required: true,
            enum: ["add", "remove", "set_balance"]
        },plan: {
            type: String,
            enum: ["monthly", "20_days", "6_months", "custom"],
            required: true
        },couponCount: {
            type: Number,
            default: 0,
            required: true,
            min: 0
        },validityDays: {
            type: Number,
            required: true,
            min: 0
        },expiresAt: {
            type: Date,
            required: true
        },previousBalance: {
            type: Number,
            default: 0,
            min: 0,
            required: true
        },newBalance: {
            type: Number,
            default: 0,
            min: 0,
            required: true
        },remarks: {
            type: String,
            maxlength: 200,
            default: "",
            trim: true,
            required: false
        }
    },{
        timestamps: true
    }
);

const CouponAdjustment = mongoose.model('CouponAdjustment', couponAdjustmentSchema);

export default CouponAdjustment;