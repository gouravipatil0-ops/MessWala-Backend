
import crypto from "crypto";
import Idempotency from "../models/idempotency.js";

// Generate SHA256 hash to identify the same request.
function createRequestHash(req) {
  const requestData = {
    method: req.method,
    path: req.originalUrl,
    body: req.body || {},
  };

  return crypto
    .createHash("sha256")
    .update(JSON.stringify(requestData))
    .digest("hex");
}

// Find an existing idempotency record.
async function getIdempotencyRecord(key, scope) {
  return Idempotency.findOne({ key, scope });
}

// Create a new idempotency record.
async function createIdempotencyRecord(data) {
  return Idempotency.create(data);
}

// Save the original response.
async function completeIdempotencyRecord(
  key,
  scope,
  responseStatus,
  responseBody
) {
  return Idempotency.findOneAndUpdate(
    { key, scope },
    {
      status: "completed",
      responseStatus,
      responseBody,
    },
    { new: true }
  );
}

// Delete failed requests so they can be retried.
async function deleteIdempotencyRecord(key, scope) {
  return Idempotency.deleteOne({ key, scope });
}

export {
  createRequestHash,
  getIdempotencyRecord,
  createIdempotencyRecord,
  completeIdempotencyRecord,
  deleteIdempotencyRecord,
};
