import dns from "node:dns";
import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("MessWala Backend is Running!");
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\x1b[34mServer running on port ${PORT}\x1b[0m`);
  });
};

startServer();