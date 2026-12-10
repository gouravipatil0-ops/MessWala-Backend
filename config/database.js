// File: database.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log("\x1b[32mMongoDB Connected Successfully!\x1b[0m");
    console.log(`\x1b[34mDatabase: ${conn.connection.name}\x1b[0m`);

    return conn; // Return the connection object for further use if needed
  } catch (error) {
    console.error("\x1b[31mMongoDB Connection Failed:\x1b[0m", error.message);
    
    throw Error("Failed to connect to MongoDB. Please check your connection string and try again.");
  }
};

module.exports = connectDB;
