
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const auditLogSchema = new mongoose.Schema(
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
        userId: {
            type: String,
            ref: "AdminUser",
            required: true
        },
        action: {
            type: String,
            required: true,
            trim: true
        },
        entity: {
            type: String,
            required: true,
            trim: true
        },
        entityId: {
            type: String,
            default: null
        },
        details: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        },
        ipAddress: {
            type: String,
            default: ""
        },
        userAgent: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

auditLogSchema.index({ messId: 1, createdAt: -1 });
auditLogSchema.index({ userId: 1, createdAt: -1 });

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;
