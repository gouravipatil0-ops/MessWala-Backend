
import {
  createRequestHash,
  getIdempotencyRecord,
  createIdempotencyRecord,
  completeIdempotencyRecord,
  deleteIdempotencyRecord,
} from "../shared/idempotency.js";

async function idempotencyMiddleware(req, res, next) {
  try {
    const key = req.headers["idempotency-key"];

    if (!key) {
      return res.status(400).json({
        success: false,
        message: "Idempotency-Key header is required",
      });
    }

    const userId = req.user?._id || req.user?.id || "anonymous";
    const scope = `${userId}:${req.method}:${req.originalUrl}`;
    const requestHash = createRequestHash(req);

    try {
      await createIdempotencyRecord({
        key,
        scope,
        requestHash,
        status: "processing",
      });
    } catch (error) {
      if (error.code !== 11000) {
        return next(error);
      }

      const existing = await getIdempotencyRecord(key, scope);

      if (!existing) {
        return res.status(409).json({
          success: false,
          message: "Request conflict. Please retry.",
        });
      }

      if (existing.requestHash !== requestHash) {
        return res.status(409).json({
          success: false,
          message: "Idempotency key already used for a different request",
        });
      }

      if (existing.status === "completed") {
        return res
          .status(existing.responseStatus || 200)
          .json(existing.responseBody);
      }

      return res.status(409).json({
        success: false,
        message: "Request is already processing",
      });
    }

    const originalJson = res.json.bind(res);

    res.json = function (responseBody) {
      const responseStatus = res.statusCode;

      const saveResponse =
        responseStatus >= 500
          ? deleteIdempotencyRecord(key, scope)
          : completeIdempotencyRecord(
              key,
              scope,
              responseStatus,
              responseBody
            );

      saveResponse
        .catch((error) => {
          console.error("Idempotency response save error:", error);
        })
        .finally(() => {
          originalJson(responseBody);
        });

      return res;
    };

    next();
  } catch (error) {
    next(error);
  }
}

export default idempotencyMiddleware;
