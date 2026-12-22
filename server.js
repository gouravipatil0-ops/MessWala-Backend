import dns from "node:dns";
import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import { z } from "zod";
import validate from "./middleware/validate.js";
import getPagination from "./shared/pagination.js";
import sendSuccess from "./shared/sendSuccess.js";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());
// temporary test route, delete after testing

app.get("/", (req, res) => {
  res.send("MessWala Backend is Running!");
});

const PORT = process.env.PORT || 3000;
// temporary test route, delete after testing


app.use(notFound);
app.use(errorHandler);
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\x1b[34mServer running on port ${PORT}\x1b[0m`);
  });
};

startServer();