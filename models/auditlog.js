
const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    messId: {
      type: String,
      default: null,
    },

    userId: {
      type: String,
      default: null,
    },

    action: {
      type: String,
      required: true,
    },

    entityType: {
      type: String,
      required: true,
    },

    entityId: {
      type: String,
      required: true,
    },

    before: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

  },
  {
    timestamps: true,
  }
);

auditLogSchema.index({ messId: 1});
auditLogSchema.index({userId: 1});
auditLogSchema.index({entityType: 1, entityId: 1});

module.exports = mongoose.model("AuditLog", auditLogSchema);
