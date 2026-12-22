
import dns from "node:dns";
import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import authRoutes from "./models/auth/auth.routes.js"
import router from "./routes/auditTest.routes.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/audit-test", router);

// Home route
app.get("/", (req, res) => {
  res.send("MessWala Backend is Running!");
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();

export default app;
