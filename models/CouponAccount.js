import mongoose from 'mongoose';

const couponAccountSchema = new mongoose.Schema(
    {
        customerId: {
            type: String,
            required: true,
            unique: true,
            index: true
        },
        balance: { 
            type: Number, 
            default: 0, 
            min: 0
        }
    },{
        timestamps: true
    }
);

const CouponAccount = mongoose.model('CouponAccount', couponAccountSchema);

export default CouponAccount;