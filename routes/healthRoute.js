import express from "express";

import { getHealth, getReadiness } from "../controllers/healthController.js";

const router = express.Router();

// Server health check endpoint
router.get("/health", getHealth);

// Database readiness check endpoint
router.get("/ready", getReadiness);

export default router;