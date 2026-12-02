
require("dotenv").config();

const express = require("express");
const connectDB = require("./src/config/database");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("MessWala Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
