
import express from "express";s
import idempotencyMiddleware from "../middleware/idempotency.js";
import { writeAudit } from "../shared/audit.js";

const router = express.Router();

// Test API for Audit Log and Idempotency
router.post(
  "/test",
  idempotencyMiddleware,
  async (req, res, next) => {
    try {
      const testRecord = {
        id: "TEST001",
        name: req.body.name || "Test User",
        amount: req.body.amount ?? 500,
      };

      // Write audit log
      await writeAudit({
        messId: "TEST_MESS",
        userId: "TEST_USER",
        action: "CREATE",
        entityType: "TestRecord",
        entityId: testRecord.id,
        before: null,
        after: testRecord,
      });

      // Send response
      return res.status(201).json({
        success: true,
        message: "Test record created successfully",
        data: testRecord,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
