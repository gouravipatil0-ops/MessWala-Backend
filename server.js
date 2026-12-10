// File: server.js
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import connectDB from "./config/database.js";
import requestLogger from "./middleware/requestLogger.js";
import errorHandler from "./middleware/errorHandler.js";
import { generalLimiter } from "./middleware/rateLimit.js";
import healthRoute from "./routes/healthRoute.js";

dotenv.config();

const frontendUrl = process.env.FRONTEND_URL;

if (!frontendUrl) {
  throw new Error("\x1b[31mFRONTEND_URL is missing in .env\x1b[0m");
}

const app = express();

// 1. Request logging and Request ID generation
app.use(requestLogger);

// 2. Security headers
app.use(helmet());

// 3. CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    if(!origin || origin === frontendUrl) {
      return callback(null, true);
    } 

    return callback(new Error(`CORS policy: Origin ${origin} is not allowed`), false);
  },
  credentials: true, // Allow cookies and credentials to be sent
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"], // Allowed HTTP methods
  allowedHeaders: ["Content-Type", "Authorization", "X-Request-ID"], // Allowed headers
}));

// 4. JSON body size limit
app.use(express.json({ limit: "10mb" })); // Limit JSON body size to 10MB

// 5. General rate limiting for all requests
app.use("/api", generalLimiter);

// 6. Root endpoint for health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the MessWala API!",
    requestId: req.id || null, // Optional: Include a request ID for tracing
  });
});


// Health routes will be registered here in the next step.
app.use("/", healthRoute);

// Register your existing application routes here.
// Example: app.use("/api/coupons", couponRoute);

// 7. Centralized error handler (always last)
app.use(errorHandler);

// 8. Start the server after connecting to the database
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    // app.listen(PORT, () => {
    //   console.log(`\x1b[38;5;208mServer running on port ${PORT}\x1b[0m`);
    //   console.log(`Open in your browser: http://localhost:${PORT}`);
    // });
  } catch (error) {
    console.error("Starting server without database connection: ",error.message);
  }

  app.listen(PORT, () => {
    console.log(`\x1b[38;5;208mServer running on port ${PORT}\x1b[0m`);
    console.log(`Open in your browser: http://localhost:${PORT}`);
  });
};

startServer();

export default app;