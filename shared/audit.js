
const AuditLog = require("../models/auditlog");

const sensitiveFields = [
  "password",
  "passwordHash",
  "token",
  "accessToken",
  "refreshToken",
  "otp",
  "authorization",
];

function sanitizeAuditData(data) {
  if (data === null || data === undefined) {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map(sanitizeAuditData);
  }

  if (typeof data !== "object") {
    return data;
  }

  // Preserve Date values.
  if (data instanceof Date) {
    return data;
  }

  // Convert Mongoose documents into plain objects.
  if (typeof data.toObject === "function") {
    data = data.toObject();
  }

  const sanitized = {};

  for (const [key, value] of Object.entries(data)) {
    const isSensitive = sensitiveFields.some(
      (field) => field.toLowerCase() === key.toLowerCase()
    );

    if (isSensitive) continue;

    sanitized[key] = sanitizeAuditData(value);
  }

  return sanitized;
}

// Usage: Record who changed what without storing sensitive fields.
async function writeAudit({
  messId,
  userId,
  action,
  entityType,
  entityId,
  before = null,
  after = null,
}) {
  if (!action || !entityType || entityId == null) {
    throw new Error(
      "Audit action, entityType and entityId are required."
    );
  }

  return AuditLog.create({
    messId: messId ? String(messId) : null,
    userId: userId ? String(userId) : null,
    action,
    entityType,
    entityId: String(entityId),
    before: before == null ? null : sanitizeAuditData(before),
    after: after == null ? null : sanitizeAuditData(after),
  });
}

module.exports = {
  writeAudit,
  sanitizeAuditData,
};
