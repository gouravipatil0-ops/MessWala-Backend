
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const passwordResetTokenSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: () => randomUUID()
        },
        userId: {
            type: String,
            ref: "AdminUser",
            required: true
        },
        tokenHash: {
            type: String,
            required: true,
            unique: true
        },
        expiresAt: {
            type: Date,
            required: true
        },
        usedAt: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
);

passwordResetTokenSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

const PasswordResetToken = mongoose.model(
    "PasswordResetToken",
    passwordResetTokenSchema
);

export default PasswordResetToken;
