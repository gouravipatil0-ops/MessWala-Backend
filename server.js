const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);


require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database.js");

const app = express();

app.use(express.json());
// hiii this is prajaktha kute mern stack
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
